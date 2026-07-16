import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { CreateAnimeDto } from './dto/create-anime.dto';
import { UpdateAnimeDto } from './dto/update-anime.dto';

@Injectable()
export class AnimeService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createAnimeDto: CreateAnimeDto) {
    const { genreIds, studioId, ...animeData } = createAnimeDto;

    return this.prisma.anime.create({
      data: {
        ...animeData,
        studio: studioId ? { connect: { id: studioId } } : undefined,
        genres: genreIds
          ? {
              create: genreIds.map((genreId) => ({
                genre: { connect: { id: genreId } },
              })),
            }
          : undefined,
      },
      include: {
        genres: { include: { genre: true } },
        studio: true,
      },
    });
  }

  async findAll(page = 1, limit = 10, search?: string, genreId?: string) {
    const skip = (page - 1) * limit;

    const where: any = {};
    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { synopsis: { contains: search, mode: 'insensitive' } },
      ];
    }
    if (genreId) {
      where.genres = { some: { genreId } };
    }

    const [anime, total] = await Promise.all([
      this.prisma.anime.findMany({
        where,
        skip,
        take: limit,
        include: {
          genres: { include: { genre: true } },
          studio: true,
          seasons: true,
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.anime.count({ where }),
    ]);

    return {
      anime,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string) {
    const anime = await this.prisma.anime.findUnique({
      where: { id },
      include: {
        genres: { include: { genre: true } },
        studio: true,
        seasons: {
          include: {
            episodes: true,
          },
          orderBy: { order: 'asc' },
        },
      },
    });

    if (!anime) {
      throw new NotFoundException('Anime not found');
    }

    return anime;
  }

  async update(id: string, updateAnimeDto: UpdateAnimeDto) {
    const { genreIds, studioId, ...animeData } = updateAnimeDto;

    await this.findOne(id);

    if (genreIds) {
      await this.prisma.animeGenre.deleteMany({ where: { animeId: id } });
    }

    return this.prisma.anime.update({
      where: { id },
      data: {
        ...animeData,
        studio: studioId ? { connect: { id: studioId } } : undefined,
        genres: genreIds
          ? {
              create: genreIds.map((genreId) => ({
                genre: { connect: { id: genreId } },
              })),
            }
          : undefined,
      },
      include: {
        genres: { include: { genre: true } },
        studio: true,
      },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.anime.delete({ where: { id } });
  }

  async togglePublish(id: string) {
    const anime = await this.findOne(id);
    return this.prisma.anime.update({
      where: { id },
      data: { isPublished: !anime.isPublished },
    });
  }
}
