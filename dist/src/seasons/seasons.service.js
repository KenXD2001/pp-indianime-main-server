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
exports.SeasonsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../database/prisma.service");
let SeasonsService = class SeasonsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(animeId, createSeasonDto) {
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
    async findAllByAnime(animeId) {
        return this.prisma.season.findMany({
            where: { animeId },
            include: { episodes: { orderBy: { episodeNumber: 'asc' } } },
            orderBy: { order: 'asc' },
        });
    }
    async findOne(id) {
        const season = await this.prisma.season.findUnique({
            where: { id },
            include: {
                episodes: { orderBy: { episodeNumber: 'asc' } },
                anime: true,
            },
        });
        if (!season)
            throw new common_1.NotFoundException('Season not found');
        return season;
    }
    async update(id, updateSeasonDto) {
        await this.findOne(id);
        return this.prisma.season.update({ where: { id }, data: updateSeasonDto });
    }
    async remove(id) {
        await this.findOne(id);
        return this.prisma.season.delete({ where: { id } });
    }
};
exports.SeasonsService = SeasonsService;
exports.SeasonsService = SeasonsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SeasonsService);
//# sourceMappingURL=seasons.service.js.map