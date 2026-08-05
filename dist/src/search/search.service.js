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
exports.SearchService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../database/prisma.service");
let SearchService = class SearchService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async search(q, genre, studio, year, status, sort, page = 1, limit = 20) {
        const skip = (page - 1) * limit;
        const where = {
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
};
exports.SearchService = SearchService;
exports.SearchService = SearchService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SearchService);
//# sourceMappingURL=search.service.js.map