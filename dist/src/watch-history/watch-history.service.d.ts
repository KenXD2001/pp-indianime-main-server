import { PrismaService } from '../database/prisma.service';
export declare class WatchHistoryService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    recordWatch(userId: string, episodeId: string, progress: number, duration: number): Promise<{
        id: string;
        duration: number;
        episodeId: string;
        progress: number;
        percentage: number;
        watchedAt: Date;
        userId: string;
    }>;
    getHistory(userId: string, page?: number, limit?: number): Promise<{
        history: ({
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
                } & {
                    id: string;
                    createdAt: Date;
                    updatedAt: Date;
                    title: string;
                    synopsis: string | null;
                    order: number;
                    animeId: string;
                };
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
        } & {
            id: string;
            duration: number;
            episodeId: string;
            progress: number;
            percentage: number;
            watchedAt: Date;
            userId: string;
        })[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    }>;
    removeFromHistory(userId: string, episodeId: string): Promise<{
        id: string;
        duration: number;
        episodeId: string;
        progress: number;
        percentage: number;
        watchedAt: Date;
        userId: string;
    }>;
    clearHistory(userId: string): Promise<import(".prisma/client").Prisma.BatchPayload>;
}
