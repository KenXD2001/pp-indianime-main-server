import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { CreateSeasonDto } from './dto/create-season.dto';
import { UpdateSeasonDto } from './dto/update-season.dto';

@Injectable()
export class SeasonsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(animeId: string, createSeasonDto: CreateSeasonDto) {
    const maxOrder = await this.prisma.season.aggregate({
      where: { animeId },
      _max: { order: true },
    });

    return this.prisma.season.create({
      data: {
        ...createSeasonDto,
        animeId,
        order: (maxOrder._max.order || 0) + 1,
      },
    });
  }

  async findAllByAnime(animeId: string) {
    return this.prisma.season.findMany({
      where: { animeId },
      include: { episodes: { orderBy: { episodeNumber: 'asc' } } },
      orderBy: { order: 'asc' },
    });
  }

  async findOne(id: string) {
    const season = await this.prisma.season.findUnique({
      where: { id },
      include: {
        episodes: { orderBy: { episodeNumber: 'asc' } },
        anime: true,
      },
    });
    if (!season) throw new NotFoundException('Season not found');
    return season;
  }

  async update(id: string, updateSeasonDto: UpdateSeasonDto) {
    await this.findOne(id);
    return this.prisma.season.update({ where: { id }, data: updateSeasonDto });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.season.delete({ where: { id } });
  }
}
