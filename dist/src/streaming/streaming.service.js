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
var StreamingService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.StreamingService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const config_1 = require("@nestjs/config");
const prisma_service_1 = require("../database/prisma.service");
const redis_service_1 = require("../redis/redis.service");
let StreamingService = StreamingService_1 = class StreamingService {
    prisma;
    jwtService;
    configService;
    redis;
    logger = new common_1.Logger(StreamingService_1.name);
    constructor(prisma, jwtService, configService, redis) {
        this.prisma = prisma;
        this.jwtService = jwtService;
        this.configService = configService;
        this.redis = redis;
    }
    async generatePlaybackToken(userId, episodeId) {
        const episode = await this.prisma.episode.findUnique({
            where: { id: episodeId },
            include: {
                assets: true,
                season: { include: { anime: true } },
            },
        });
        if (!episode) {
            throw new common_1.NotFoundException('Episode not found');
        }
        if (episode.processingStatus !== 'COMPLETED') {
            throw new common_1.NotFoundException('Episode is not ready for playback');
        }
        if (!episode.isPublished) {
            throw new common_1.NotFoundException('Episode is not published');
        }
        const token = this.jwtService.sign({
            sub: userId,
            episodeId,
            type: 'playback',
        }, {
            secret: this.configService.getOrThrow('JWT_ACCESS_SECRET'),
            expiresIn: '2h',
        });
        const expiresAt = new Date();
        expiresAt.setHours(expiresAt.getHours() + 2);
        await this.redis.set(`playback:${token}`, JSON.stringify({ userId, episodeId }), 7200);
        const streamingUrl = this.configService.getOrThrow('STREAMING_SERVER_URL');
        return {
            streamingUrl,
            token,
            expiresAt,
        };
    }
    async validatePlaybackToken(token) {
        try {
            const payload = this.jwtService.verify(token, {
                secret: this.configService.getOrThrow('JWT_ACCESS_SECRET'),
            });
            if (payload.type !== 'playback') {
                return null;
            }
            const storedData = await this.redis.get(`playback:${token}`);
            if (!storedData) {
                return null;
            }
            return {
                episodeId: payload.episodeId,
                userId: payload.sub,
            };
        }
        catch {
            return null;
        }
    }
    async getEpisodeForPlayback(episodeId) {
        const episode = await this.prisma.episode.findUnique({
            where: { id: episodeId },
            include: {
                assets: true,
                subtitles: true,
                season: {
                    include: {
                        anime: true,
                        episodes: {
                            orderBy: { episodeNumber: 'asc' },
                            select: { id: true, episodeNumber: true, title: true },
                        },
                    },
                },
            },
        });
        if (!episode) {
            throw new common_1.NotFoundException('Episode not found');
        }
        const currentIndex = episode.season.episodes.findIndex((e) => e.id === episodeId);
        const nextEpisode = currentIndex < episode.season.episodes.length - 1
            ? episode.season.episodes[currentIndex + 1]
            : null;
        return {
            episode,
            nextEpisode,
        };
    }
};
exports.StreamingService = StreamingService;
exports.StreamingService = StreamingService = StreamingService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        jwt_1.JwtService,
        config_1.ConfigService,
        redis_service_1.RedisService])
], StreamingService);
//# sourceMappingURL=streaming.service.js.map