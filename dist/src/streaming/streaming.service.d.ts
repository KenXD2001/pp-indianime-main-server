import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../database/prisma.service';
import { RedisService } from '../redis/redis.service';
export interface PlaybackTokenPayload {
    episodeId: string;
    userId: string;
    quality?: string;
}
export interface PlaybackInfo {
    streamingUrl: string;
    token: string;
    expiresAt: Date;
}
export declare class StreamingService {
    private readonly prisma;
    private readonly jwtService;
    private readonly configService;
    private readonly redis;
    private readonly logger;
    constructor(prisma: PrismaService, jwtService: JwtService, configService: ConfigService, redis: RedisService);
    generatePlaybackToken(userId: string, episodeId: string): Promise<PlaybackInfo>;
    validatePlaybackToken(token: string): Promise<PlaybackTokenPayload | null>;
    getEpisodeForPlayback(episodeId: string): Promise<{
        episode: {
            season: {
                anime: {
                    id: string;
                    createdAt: Date;
                    updatedAt: Date;
                    studioId: string | null;
                    title: string;
                    synopsis: string | null;
                    type: string | null;
                    status: string | null;
                    totalEpisodes: number | null;
                    isPublished: boolean;
                    posterUrl: string | null;
                    bannerUrl: string | null;
                    releaseDate: Date | null;
                    averageRating: number | null;
                };
                episodes: {
                    id: string;
                    title: string;
                    episodeNumber: number;
                }[];
            } & {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                title: string;
                synopsis: string | null;
                order: number;
                animeId: string;
            };
            assets: {
                id: string;
                createdAt: Date;
                quality: string;
                playlistUrl: string;
                fileSize: number | null;
                episodeId: string;
            }[];
            subtitles: {
                id: string;
                createdAt: Date;
                episodeId: string;
                language: string;
                label: string;
                fileUrl: string;
            }[];
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            synopsis: string | null;
            isPublished: boolean;
            episodeNumber: number;
            duration: number | null;
            thumbnailUrl: string | null;
            processingStatus: import(".prisma/client").$Enums.ProcessingStatus;
            seasonId: string;
        };
        nextEpisode: {
            id: string;
            title: string;
            episodeNumber: number;
        } | null;
    }>;
}
