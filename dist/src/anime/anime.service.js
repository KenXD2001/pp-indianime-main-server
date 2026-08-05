"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnimeService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../database/prisma.service");
let AnimeService = class AnimeService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createAnimeDto) {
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
    async findAll(page = 1, limit = 10, search, genreId, format, source, countryOfOrigin, seasonYear, tagId, seasonPeriod, status, studioId, sort, isPublished) {
        const skip = (page - 1) * limit;
        const where = {};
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
            where.format = format;
        }
        if (source) {
            where.source = source;
        }
        if (countryOfOrigin) {
            where.countryOfOrigin = countryOfOrigin;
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
        let orderBy = { createdAt: 'desc' };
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
        let seasonPeriod;
        if (month >= 0 && month <= 2)
            seasonPeriod = 'WINTER';
        else if (month >= 3 && month <= 5)
            seasonPeriod = 'SPRING';
        else if (month >= 6 && month <= 8)
            seasonPeriod = 'SUMMER';
        else
            seasonPeriod = 'FALL';
        const currentYear = now.getFullYear();
        return this.prisma.anime.findMany({
            where: {
                isPublished: true,
                seasons: {
                    some: {
                        seasonPeriod: seasonPeriod,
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
    async findOne(id) {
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
            throw new common_1.NotFoundException('Anime not found');
        }
        const airedEpisodes = anime.seasons.reduce((count, season) => count + season.episodes.filter((ep) => ep.isPublished).length, 0);
        const completionPercentage = anime.totalEpisodes && anime.totalEpisodes > 0
            ? Math.min(Math.round((airedEpisodes / anime.totalEpisodes) * 100), 100)
            : null;
        return {
            ...anime,
            completionPercentage,
        };
    }
    async update(id, updateAnimeDto) {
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
    async remove(id) {
        await this.findOne(id);
        return this.prisma.anime.delete({ where: { id } });
    }
    async togglePublish(id) {
        const anime = await this.findOne(id);
        return this.prisma.anime.update({
            where: { id },
            data: { isPublished: !anime.isPublished },
        });
    }
};
exports.AnimeService = AnimeService;
exports.AnimeService = AnimeService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AnimeService);
//# sourceMappingURL=anime.service.js.map