import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../database/prisma.service';
import { CreateEpisodeDto } from './dto/create-episode.dto';
import { UpdateEpisodeDto } from './dto/update-episode.dto';
import { ProcessingStatus, Prisma } from '@prisma/client';
import * as crypto from 'crypto';

@Injectable()
export class EpisodesService {
  private readonly logger = new Logger(EpisodesService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
  ) {}

  async create(seasonId: string, createEpisodeDto: CreateEpisodeDto) {
    return this.prisma.episode.create({
      data: {
        episodeNumber: createEpisodeDto.episodeNumber,
        title: createEpisodeDto.title,
        synopsis: createEpisodeDto.synopsis,
        duration: createEpisodeDto.duration,
        thumbnailUrl: createEpisodeDto.thumbnailUrl,
        processingStatus:
          createEpisodeDto.processingStatus || ProcessingStatus.PENDING,
        seasonId,
      },
    });
  }

  async findAllBySeason(seasonId: string) {
    return this.prisma.episode.findMany({
      where: { seasonId },
      include: { assets: true, subtitles: true },
      orderBy: { episodeNumber: 'asc' },
    });
  }

  async findOne(id: string) {
    const episode = await this.prisma.episode.findUnique({
      where: { id },
      include: {
        assets: true,
        subtitles: true,
        season: { include: { anime: true } },
      },
    });
    if (!episode) throw new NotFoundException('Episode not found');
    return episode;
  }

  async update(id: string, updateEpisodeDto: UpdateEpisodeDto) {
    await this.findOne(id);
    return this.prisma.episode.update({
      where: { id },
      data: {
        ...updateEpisodeDto,
        processingStatus: updateEpisodeDto.processingStatus,
      },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.episode.delete({ where: { id } });
  }

  async togglePublish(id: string) {
    const episode = await this.findOne(id);
    return this.prisma.episode.update({
      where: { id },
      data: { isPublished: !episode.isPublished },
    });
  }

  async findRecent(limit = 10) {
    return this.prisma.episode.findMany({
      where: { isPublished: true },
      include: {
        assets: true,
        subtitles: true,
        season: {
          include: {
            anime: {
              include: {
                genres: { include: { genre: true } },
                studio: true,
              },
            },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
      take: limit,
    });
  }

  async updateProcessingStatus(
    id: string,
    dto: {
      processingStatus: string;
      assets?: { quality: string; playlistUrl: string; fileSize?: number }[];
      thumbnailUrl?: string;
    },
  ) {
    await this.findOne(id);

    const updateData: Prisma.EpisodeUpdateInput = {
      processingStatus: dto.processingStatus as ProcessingStatus,
    };

    if (dto.thumbnailUrl) {
      updateData.thumbnailUrl = dto.thumbnailUrl;
    }

    if (dto.assets && dto.assets.length > 0) {
      await this.prisma.episodeAsset.deleteMany({ where: { episodeId: id } });
      updateData.assets = {
        create: dto.assets.map((asset) => ({
          quality: asset.quality,
          playlistUrl: asset.playlistUrl,
          fileSize: asset.fileSize ?? null,
        })),
      };
    }

    return this.prisma.episode.update({
      where: { id },
      data: updateData,
      include: { assets: true, subtitles: true },
    });
  }

  async addSubtitle(
    episodeId: string,
    dto: { language: string; label: string; fileUrl: string },
  ) {
    await this.findOne(episodeId);
    return this.prisma.subtitle.create({
      data: {
        language: dto.language,
        label: dto.label,
        fileUrl: dto.fileUrl,
        episodeId,
      },
    });
  }

  async removeSubtitle(episodeId: string, subtitleId: string) {
    await this.findOne(episodeId);
    return this.prisma.subtitle.delete({
      where: { id: subtitleId },
    });
  }

  async triggerProcessing(episodeId: string, videoUrl: string) {
    // Ensure the episode exists and is visible (throws NotFound otherwise)
    await this.findOne(episodeId);
    const mediaProcessorUrl = this.configService.get<string>(
      'MEDIA_PROCESSOR_URL',
    );
    const backendUrl = this.configService.get<string>('HOST', 'localhost');
    const backendPort = this.configService.get<number>('PORT', 8081);

    if (!mediaProcessorUrl) {
      throw new Error('MEDIA_PROCESSOR_URL is not configured');
    }

    const jobId = crypto.randomUUID();
    const callbackUrl = `http://${backendUrl}:${backendPort}/api/v1/episodes/${episodeId}/status`;

    this.logger.log(
      `Triggering processing for episode ${episodeId}, job ${jobId}`,
    );

    const response = await fetch(
      `${mediaProcessorUrl}/api/v1/processing/process`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          job_id: jobId,
          episode_id: episodeId,
          video_url: videoUrl,
          callback_url: callbackUrl,
        }),
      },
    );

    if (!response.ok) {
      const text = await response.text();
      this.logger.error(
        `Media processor responded with ${response.status}: ${text}`,
      );
      throw new Error(`Media processor returned ${response.status}`);
    }

    const result: unknown = await response.json();
    this.logger.log(`Processing triggered: ${JSON.stringify(result)}`);

    await this.prisma.episode.update({
      where: { id: episodeId },
      data: { processingStatus: ProcessingStatus.PENDING },
    });

    return {
      jobId,
      status: 'queued',
      message: 'Video processing triggered successfully',
    };
  }
}
