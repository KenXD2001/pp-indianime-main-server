import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class ContinueWatchingService {
  constructor(private readonly prisma: PrismaService) {}

  async updateProgress(
    userId: string,
    episodeId: string,
    progress: number,
    duration: number,
  ) {
    const percentage =
      duration > 0 ? Math.min((progress / duration) * 100, 100) : 0;
    const isCompleted = percentage >= 90;

    return this.prisma.continueWatching.upsert({
      where: {
        userId_episodeId: { userId, episodeId },
      },
      update: {
        progress,
        duration,
        percentage,
        isCompleted,
        updatedAt: new Date(),
      },
      create: {
        userId,
        episodeId,
        progress,
        duration,
        percentage,
        isCompleted,
      },
    });
  }

  async getContinueWatching(userId: string) {
    return this.prisma.continueWatching.findMany({
      where: {
        userId,
        isCompleted: false,
      },
      include: {
        episode: {
          include: {
            season: { include: { anime: true } },
          },
        },
      },
      orderBy: { updatedAt: 'desc' },
      take: 20,
    });
  }

  async remove(userId: string, episodeId: string) {
    return this.prisma.continueWatching.delete({
      where: { userId_episodeId: { userId, episodeId } },
    });
  }
}
