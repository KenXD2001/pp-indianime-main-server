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
    async findAll(page = 1, limit = 10, search, genreId) {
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
    async findOne(id) {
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
            throw new common_1.NotFoundException('Anime not found');
        }
        return anime;
    }
    async update(id, updateAnimeDto) {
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