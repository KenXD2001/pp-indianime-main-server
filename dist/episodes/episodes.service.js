"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var EpisodesService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.EpisodesService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const prisma_service_1 = require("../database/prisma.service");
const client_1 = require("@prisma/client");
const crypto = __importStar(require("crypto"));
let EpisodesService = EpisodesService_1 = class EpisodesService {
    prisma;
    configService;
    logger = new common_1.Logger(EpisodesService_1.name);
    constructor(prisma, configService) {
        this.prisma = prisma;
        this.configService = configService;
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
    async togglePublish(id) {
        const episode = await this.findOne(id);
        return this.prisma.episode.update({
            where: { id },
            data: { isPublished: !episode.isPublished },
        });
    }
    async findRecent(limit = 10) {
        return this.prisma.episode.findMany({
            where: { isPublished: true },
            include: {
                assets: true,
                subtitles: true,
                season: {
                    include: {
                        anime: {
                            include: {
                                genres: { include: { genre: true } },
                                studio: true,
                            },
                        },
                    },
                },
            },
            orderBy: { createdAt: 'desc' },
            take: limit,
        });
    }
    async updateProcessingStatus(id, dto) {
        await this.findOne(id);
        const updateData = {
            processingStatus: dto.processingStatus,
        };
        if (dto.thumbnailUrl) {
            updateData.thumbnailUrl = dto.thumbnailUrl;
        }
        if (dto.assets && dto.assets.length > 0) {
            await this.prisma.episodeAsset.deleteMany({ where: { episodeId: id } });
            updateData.assets = {
                create: dto.assets.map((asset) => ({
                    quality: asset.quality,
                    playlistUrl: asset.playlistUrl,
                    fileSize: asset.fileSize ?? null,
                })),
            };
        }
        return this.prisma.episode.update({
            where: { id },
            data: updateData,
            include: { assets: true, subtitles: true },
        });
    }
    async addSubtitle(episodeId, dto) {
        await this.findOne(episodeId);
        return this.prisma.subtitle.create({
            data: {
                language: dto.language,
                label: dto.label,
                fileUrl: dto.fileUrl,
                episodeId,
            },
        });
    }
    async removeSubtitle(episodeId, subtitleId) {
        await this.findOne(episodeId);
        return this.prisma.subtitle.delete({
            where: { id: subtitleId },
        });
    }
    async triggerProcessing(episodeId, videoUrl) {
        await this.findOne(episodeId);
        const mediaProcessorUrl = this.configService.get('MEDIA_PROCESSOR_URL');
        const backendUrl = this.configService.get('HOST', 'localhost');
        const backendPort = this.configService.get('PORT', 8081);
        if (!mediaProcessorUrl) {
            throw new Error('MEDIA_PROCESSOR_URL is not configured');
        }
        const jobId = crypto.randomUUID();
        const callbackUrl = `http://${backendUrl}:${backendPort}/api/v1/episodes/${episodeId}/status`;
        this.logger.log(`Triggering processing for episode ${episodeId}, job ${jobId}`);
        const response = await fetch(`${mediaProcessorUrl}/api/v1/processing/process`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                job_id: jobId,
                episode_id: episodeId,
                video_url: videoUrl,
                callback_url: callbackUrl,
            }),
        });
        if (!response.ok) {
            const text = await response.text();
            this.logger.error(`Media processor responded with ${response.status}: ${text}`);
            throw new Error(`Media processor returned ${response.status}`);
        }
        const result = await response.json();
        this.logger.log(`Processing triggered: ${JSON.stringify(result)}`);
        await this.prisma.episode.update({
            where: { id: episodeId },
            data: { processingStatus: client_1.ProcessingStatus.PENDING },
        });
        return {
            jobId,
            status: 'queued',
            message: 'Video processing triggered successfully',
        };
    }
};
exports.EpisodesService = EpisodesService;
exports.EpisodesService = EpisodesService = EpisodesService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        config_1.ConfigService])
], EpisodesService);
//# sourceMappingURL=episodes.service.js.map