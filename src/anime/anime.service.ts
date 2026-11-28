import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { CreateAnimeDto } from './dto/create-anime.dto';
import { UpdateAnimeDto } from './dto/update-anime.dto';
import { SetRelationsDto } from './dto/set-relations.dto';
import {
  Prisma,
  AnimeFormat,
  AnimeSource,
  CountryOfOrigin,
  SeasonPeriod,
} from '@prisma/client';
import { parseEnumParam } from '../common/utils/enum.utils';

const relatedAnimeSelect = {
  id: true,
  title: true,
  posterUrl: true,
  bannerUrl: true,
  format: true,
  type: true,
  seasonYear: true,
  releaseDate: true,
  averageRating: true,
  totalEpisodes: true,
  status: true,
  countryOfOrigin: true,
} satisfies Prisma.AnimeSelect;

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
    const formatEnum = parseEnumParam(format, AnimeFormat, 'format');
    if (formatEnum) {
      where.format = formatEnum;
    }
    const sourceEnum = parseEnumParam(source, AnimeSource, 'source');
    if (sourceEnum) {
      where.source = sourceEnum;
    }
    const countryOfOriginEnum = parseEnumParam(
      countryOfOrigin,
      CountryOfOrigin,
      'countryOfOrigin',
    );
    if (countryOfOriginEnum) {
      where.countryOfOrigin = countryOfOriginEnum;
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
    let seasonPeriod: SeasonPeriod;
    if (month >= 0 && month <= 2) seasonPeriod = SeasonPeriod.WINTER;
    else if (month >= 3 && month <= 5) seasonPeriod = SeasonPeriod.SPRING;
    else if (month >= 6 && month <= 8) seasonPeriod = SeasonPeriod.SUMMER;
    else seasonPeriod = SeasonPeriod.FALL;

    const currentYear = now.getFullYear();

    return this.prisma.anime.findMany({
      where: {
        isPublished: true,
        seasons: {
          some: {
            seasonPeriod,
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
        relations: {
          include: {
            relatedAnime: { select: relatedAnimeSelect },
          },
          orderBy: [{ order: 'asc' }, { relation: 'asc' }],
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

  /**
   * Chronological franchise chain for an entry: direct relations from this
   * entry plus reverse relations pointing at it, merged and sorted by order.
   */
  async getRelations(id: string) {
    await this.findOne(id);

    const [outgoing, incoming] = await this.prisma.$transaction([
      this.prisma.animeRelation.findMany({
        where: { animeId: id },
        include: { relatedAnime: { select: relatedAnimeSelect } },
        orderBy: [{ order: 'asc' }, { relation: 'asc' }],
      }),
      this.prisma.animeRelation.findMany({
        where: { relatedAnimeId: id },
        include: { anime: { select: relatedAnimeSelect } },
        orderBy: [{ order: 'asc' }, { relation: 'asc' }],
      }),
    ]);

    const relations = [
      ...outgoing.map((r) => ({
        id: r.id,
        relation: r.relation,
        order: r.order,
        direction: 'outgoing' as const,
        anime: r.relatedAnime,
      })),
      ...incoming.map((r) => ({
        id: r.id,
        relation: r.relation,
        order: r.order,
        direction: 'incoming' as const,
        anime: r.anime,
      })),
    ];

    relations.sort(
      (a, b) =>
        a.order - b.order ||
        (a.anime.seasonYear ?? 0) - (b.anime.seasonYear ?? 0) ||
        a.relation.localeCompare(b.relation),
    );

    return { relations };
  }

  /**
   * Replace the complete relation set for an entry (admin only).
   */
  async setRelations(id: string, dto: SetRelationsDto) {
    await this.findOne(id);

    const relatedIds = dto.relations.map((r) => r.relatedAnimeId);
    if (new Set(relatedIds).size !== relatedIds.length) {
      throw new BadRequestException('Duplicate entries in relations list');
    }
    if (relatedIds.includes(id)) {
      throw new BadRequestException('An anime cannot be related to itself');
    }
    const found = await this.prisma.anime.findMany({
      where: { id: { in: relatedIds } },
      select: { id: true },
    });
    if (found.length !== relatedIds.length) {
      throw new BadRequestException('One or more related anime were not found');
    }

    return this.prisma.$transaction(async (tx) => {
      await tx.animeRelation.deleteMany({ where: { animeId: id } });
      if (dto.relations.length > 0) {
        await tx.animeRelation.createMany({
          data: dto.relations.map((r, index) => ({
            animeId: id,
            relatedAnimeId: r.relatedAnimeId,
            relation: r.relation,
            order: r.order ?? index,
          })),
        });
      }
      return tx.animeRelation.findMany({
        where: { animeId: id },
        include: { relatedAnime: { select: relatedAnimeSelect } },
        orderBy: [{ order: 'asc' }, { relation: 'asc' }],
      });
    });
  }
}
