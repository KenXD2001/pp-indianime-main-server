import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class SearchService {
  constructor(private readonly prisma: PrismaService) {}

  async search(
    q?: string,
    genre?: string,
    studio?: string,
    year?: string,
    status?: string,
    sort?: string,
    page = 1,
    limit = 20,
  ) {
    const skip = (page - 1) * limit;

    const where: Prisma.AnimeWhereInput = {
      isPublished: true,
    };

    if (q) {
      where.OR = [
        { title: { contains: q, mode: 'insensitive' } },
        { synopsis: { contains: q, mode: 'insensitive' } },
      ];
    }
    if (genre) {
      where.genres = { some: { genre: { slug: genre } } };
    }
    if (studio) {
      where.studio = { name: { contains: studio, mode: 'insensitive' } };
    }
    if (year) {
      where.seasonYear = parseInt(year, 10);
    }
    if (status) {
      where.status = status;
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
}
