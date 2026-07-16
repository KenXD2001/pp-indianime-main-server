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
exports.EpisodesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../database/prisma.service");
const client_1 = require("@prisma/client");
let EpisodesService = class EpisodesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(seasonId, createEpisodeDto) {
        return this.prisma.episode.create({
            data: {
                episodeNumber: createEpisodeDto.episodeNumber,
                title: createEpisodeDto.title,
                synopsis: createEpisodeDto.synopsis,
                duration: createEpisodeDto.duration,
                thumbnailUrl: createEpisodeDto.thumbnailUrl,
                processingStatus: createEpisodeDto.processingStatus || client_1.ProcessingStatus.PENDING,
                seasonId,
            },
        });
    }
    async findAllBySeason(seasonId) {
        return this.prisma.episode.findMany({
            where: { seasonId },
            include: { assets: true, subtitles: true },
            orderBy: { episodeNumber: 'asc' },
        });
    }
    async findOne(id) {
        const episode = await this.prisma.episode.findUnique({
            where: { id },
            include: {
                assets: true,
                subtitles: true,
                season: { include: { anime: true } },
            },
        });
        if (!episode)
            throw new common_1.NotFoundException('Episode not found');
        return episode;
    }
    async update(id, updateEpisodeDto) {
        await this.findOne(id);
        return this.prisma.episode.update({
            where: { id },
            data: {
                ...updateEpisodeDto,
                processingStatus: updateEpisodeDto.processingStatus,
            },
        });
    }
    async remove(id) {
        await this.findOne(id);
        return this.prisma.episode.delete({ where: { id } });
    }
    async updateProcessingStatus(id, status) {
        await this.findOne(id);
        return this.prisma.episode.update({
            where: { id },
            data: { processingStatus: status },
        });
    }
};
exports.EpisodesService = EpisodesService;
exports.EpisodesService = EpisodesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], EpisodesService);
//# sourceMappingURL=episodes.service.js.map