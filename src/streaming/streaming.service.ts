import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../database/prisma.service';
import { RedisService } from '../redis/redis.service';

export interface PlaybackTokenPayload {
  episodeId: string;
  userId: string;
  quality?: string;
}

/** Claims encoded in a playback JWT. */
interface PlaybackTokenJwt {
  sub: string;
  episodeId: string;
  type?: string;
  quality?: string;
}

export interface PlaybackInfo {
  streamingUrl: string;
  token: string;
  expiresAt: Date;
}

@Injectable()
export class StreamingService {
  private readonly logger = new Logger(StreamingService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly redis: RedisService,
  ) {}

  async generatePlaybackToken(
    userId: string,
    episodeId: string,
  ): Promise<PlaybackInfo> {
    const episode = await this.prisma.episode.findUnique({
      where: { id: episodeId },
      include: {
        assets: true,
        season: { include: { anime: true } },
      },
    });

    if (!episode) {
      throw new NotFoundException('Episode not found');
    }

    if (episode.processingStatus !== 'COMPLETED') {
      throw new NotFoundException('Episode is not ready for playback');
    }

    if (!episode.isPublished) {
      throw new NotFoundException('Episode is not published');
    }

    const token = this.jwtService.sign(
      {
        sub: userId,
        episodeId,
        type: 'playback',
      },
      {
        secret: this.configService.getOrThrow<string>('JWT_ACCESS_SECRET'),
        expiresIn: '2h',
      },
    );

    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + 2);

    await this.redis.set(
      `playback:${token}`,
      JSON.stringify({ userId, episodeId }),
      7200,
    );

    const streamingUrl = this.configService.getOrThrow<string>(
      'STREAMING_SERVER_URL',
    );

    return {
      streamingUrl,
      token,
      expiresAt,
    };
  }

  async validatePlaybackToken(
    token: string,
  ): Promise<PlaybackTokenPayload | null> {
    try {
      const payload = this.jwtService.verify<PlaybackTokenJwt>(token, {
        secret: this.configService.getOrThrow<string>('JWT_ACCESS_SECRET'),
      });

      if (payload.type !== 'playback') {
        return null;
      }

      const storedData = await this.redis.get(`playback:${token}`);
      if (!storedData) {
        return null;
      }

      return {
        episodeId: payload.episodeId,
        userId: payload.sub,
      };
    } catch {
      return null;
    }
  }

  async getEpisodeForPlayback(episodeId: string) {
    const episode = await this.prisma.episode.findUnique({
      where: { id: episodeId },
      include: {
        assets: true,
        subtitles: true,
        season: {
          include: {
            anime: true,
            episodes: {
              orderBy: { episodeNumber: 'asc' },
              select: { id: true, episodeNumber: true, title: true },
            },
          },
        },
      },
    });

    if (!episode) {
      throw new NotFoundException('Episode not found');
    }

    const currentIndex = episode.season.episodes.findIndex(
      (e) => e.id === episodeId,
    );
    const nextEpisode =
      currentIndex < episode.season.episodes.length - 1
        ? episode.season.episodes[currentIndex + 1]
        : null;

    return {
      episode,
      nextEpisode,
    };
  }
}
