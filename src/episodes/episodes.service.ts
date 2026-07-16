import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { CreateEpisodeDto } from './dto/create-episode.dto';
import { UpdateEpisodeDto } from './dto/update-episode.dto';
import { ProcessingStatus } from '@prisma/client';

@Injectable()
export class EpisodesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(seasonId: string, createEpisodeDto: CreateEpisodeDto) {
    return this.prisma.episode.create({
      data: {
        episodeNumber: createEpisodeDto.episodeNumber,
        title: createEpisodeDto.title,
        synopsis: createEpisodeDto.synopsis,
        duration: createEpisodeDto.duration,
        thumbnailUrl: createEpisodeDto.thumbnailUrl,
        processingStatus: createEpisodeDto.processingStatus || ProcessingStatus.PENDING,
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
        processingStatus: updateEpisodeDto.processingStatus as ProcessingStatus | undefined,
      },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.episode.delete({ where: { id } });
  }

  async updateProcessingStatus(id: string, status: ProcessingStatus) {
    await this.findOne(id);
    return this.prisma.episode.update({
      where: { id },
      data: { processingStatus: status },
    });
  }
}
