import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class WatchHistoryService {
  constructor(private readonly prisma: PrismaService) {}

  async recordWatch(
    userId: string,
    episodeId: string,
    progress: number,
    duration: number,
  ) {
    const percentage =
      duration > 0 ? Math.min((progress / duration) * 100, 100) : 0;

    return this.prisma.watchHistory.upsert({
      where: {
        userId_episodeId: { userId, episodeId },
      },
      update: {
        progress,
        duration,
        percentage,
        watchedAt: new Date(),
      },
      create: {
        userId,
        episodeId,
        progress,
        duration,
        percentage,
      },
    });
  }

  async getHistory(userId: string, page = 1, limit = 10) {
    const skip = (page - 1) * limit;

    const [history, total] = await Promise.all([
      this.prisma.watchHistory.findMany({
        where: { userId },
        skip,
        take: limit,
        include: {
          episode: {
            include: {
              season: { include: { anime: true } },
            },
          },
        },
        orderBy: { watchedAt: 'desc' },
      }),
      this.prisma.watchHistory.count({ where: { userId } }),
    ]);

    return {
      history,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    };
  }

  async removeFromHistory(userId: string, episodeId: string) {
    return this.prisma.watchHistory.delete({
      where: { userId_episodeId: { userId, episodeId } },
    });
  }

  async clearHistory(userId: string) {
    return this.prisma.watchHistory.deleteMany({ where: { userId } });
  }
}
