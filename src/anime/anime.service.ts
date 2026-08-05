import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { CreateAnimeDto } from './dto/create-anime.dto';
import { UpdateAnimeDto } from './dto/update-anime.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class AnimeService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createAnimeDto: CreateAnimeDto) {
    const { genreIds, tagIds, studioId, ...animeData } = createAnimeDto;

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
        tags: tagIds
          ? {
              create: tagIds.map((tagId) => ({
                tag: { connect: { id: tagId } },
              })),
            }
          : undefined,
      },
      include: {
        genres: { include: { genre: true } },
        tags: { include: { tag: true } },
        studio: true,
      },
    });
  }

  async findAll(
    page = 1,
    limit = 10,
    search?: string,
    genreId?: string,
    format?: string,
    source?: string,
    countryOfOrigin?: string,
    seasonYear?: string,
    tagId?: string,
    seasonPeriod?: string,
    status?: string,
    studioId?: string,
    sort?: string,
    isPublished?: string,
  ) {
    const skip = (page - 1) * limit;

    const where: Prisma.AnimeWhereInput = {};

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { synopsis: { contains: search, mode: 'insensitive' } },
      ];
    }
    if (genreId) {
      where.genres = { some: { genreId } };
    }
    if (tagId) {
      where.tags = { some: { tagId } };
    }
    if (format) {
      where.format = format as any;
    }
    if (source) {
      where.source = source as any;
    }
    if (countryOfOrigin) {
      where.countryOfOrigin = countryOfOrigin as any;
    }
    if (seasonYear) {
      where.seasonYear = parseInt(seasonYear, 10);
    }
    if (status) {
      where.status = status;
    }
    if (studioId) {
      where.studioId = studioId;
    }
    if (isPublished !== undefined) {
      where.isPublished = isPublished === 'true';
    }

    let orderBy: Prisma.AnimeOrderByWithRelationInput = { createdAt: 'desc' };
    switch (sort) {
      case 'newest':
        orderBy = { releaseDate: 'desc' };
        break;
      case 'oldest':
        orderBy = { releaseDate: 'asc' };
        break;
      case 'rating':
        orderBy = { averageRating: 'desc' };
        break;
      case 'title-az':
        orderBy = { title: 'asc' };
        break;
      case 'title-za':
        orderBy = { title: 'desc' };
        break;
      case 'popularity':
      default:
        orderBy = { averageRating: 'desc' };
        break;
    }

    const [anime, total] = await Promise.all([
      this.prisma.anime.findMany({
        where,
        skip,
        take: limit,
        include: {
          genres: { include: { genre: true } },
          tags: { include: { tag: true } },
          studio: true,
          seasons: true,
        },
        orderBy,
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

  async findFeatured() {
    return this.prisma.anime.findMany({
      where: { isPublished: true },
      include: {
        genres: { include: { genre: true } },
        tags: { include: { tag: true } },
        studio: true,
        seasons: {
          include: {
            episodes: { where: { isPublished: true } },
          },
        },
      },
      orderBy: { averageRating: 'desc' },
      take: 3,
    });
  }

  async findTrending(limit = 10) {
    return this.prisma.anime.findMany({
      where: { isPublished: true },
      include: {
        genres: { include: { genre: true } },
        tags: { include: { tag: true } },
        studio: true,
        seasons: true,
      },
      orderBy: { averageRating: 'desc' },
      take: limit,
    });
  }

  async findUpcoming(limit = 6) {
    return this.prisma.anime.findMany({
      where: {
        status: 'upcoming',
        isPublished: true,
      },
      include: {
        genres: { include: { genre: true } },
        tags: { include: { tag: true } },
        studio: true,
        seasons: true,
      },
      orderBy: { releaseDate: 'asc' },
      take: limit,
    });
  }

  async findCurrentSeason(limit = 32) {
    const now = new Date();
    const month = now.getMonth();
    let seasonPeriod: string;
    if (month >= 0 && month <= 2) seasonPeriod = 'WINTER';
    else if (month >= 3 && month <= 5) seasonPeriod = 'SPRING';
    else if (month >= 6 && month <= 8) seasonPeriod = 'SUMMER';
    else seasonPeriod = 'FALL';

    const currentYear = now.getFullYear();

    return this.prisma.anime.findMany({
      where: {
        isPublished: true,
        seasons: {
          some: {
            seasonPeriod: seasonPeriod as any,
            seasonYear: currentYear,
          },
        },
      },
      include: {
        genres: { include: { genre: true } },
        tags: { include: { tag: true } },
        studio: true,
        seasons: true,
      },
      orderBy: { averageRating: 'desc' },
      take: limit,
    });
  }

  async findOne(id: string) {
    const anime = await this.prisma.anime.findUnique({
      where: { id },
      include: {
        genres: { include: { genre: true } },
        tags: { include: { tag: true } },
        studio: true,
        seasons: {
          include: {
            episodes: {
              include: { assets: true, subtitles: true },
              orderBy: { episodeNumber: 'asc' },
            },
          },
          orderBy: { order: 'asc' },
        },
      },
    });

    if (!anime) {
      throw new NotFoundException('Anime not found');
    }

    const airedEpisodes = anime.seasons.reduce(
      (count, season) =>
        count + season.episodes.filter((ep) => ep.isPublished).length,
      0,
    );

    const completionPercentage =
      anime.totalEpisodes && anime.totalEpisodes > 0
        ? Math.min(Math.round((airedEpisodes / anime.totalEpisodes) * 100), 100)
        : null;

    return {
      ...anime,
      completionPercentage,
    };
  }

  async update(id: string, updateAnimeDto: UpdateAnimeDto) {
    const { genreIds, tagIds, studioId, ...animeData } = updateAnimeDto;

    await this.findOne(id);

    if (genreIds) {
      await this.prisma.animeGenre.deleteMany({ where: { animeId: id } });
    }

    if (tagIds) {
      await this.prisma.animeTag.deleteMany({ where: { animeId: id } });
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
        tags: tagIds
          ? {
              create: tagIds.map((tagId) => ({
                tag: { connect: { id: tagId } },
              })),
            }
          : undefined,
      },
      include: {
        genres: { include: { genre: true } },
        tags: { include: { tag: true } },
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
