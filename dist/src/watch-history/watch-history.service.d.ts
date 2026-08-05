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
                        title: string;
                        synopsis: string | null;
                        isPublished: boolean;
                        studioId: string | null;
                        type: string | null;
                        format: import(".prisma/client").$Enums.AnimeFormat | null;
                        status: string | null;
                        seasonYear: number | null;
                        totalEpisodes: number | null;
                        averageRating: number | null;
                        source: import(".prisma/client").$Enums.AnimeSource | null;
                        countryOfOrigin: import(".prisma/client").$Enums.CountryOfOrigin | null;
                        posterUrl: string | null;
                        bannerUrl: string | null;
                        releaseDate: Date | null;
                    };
                } & {
                    id: string;
                    createdAt: Date;
                    updatedAt: Date;
                    title: string | null;
                    synopsis: string | null;
                    seasonYear: number | null;
                    posterUrl: string | null;
                    order: number;
                    seasonPeriod: import(".prisma/client").$Enums.SeasonPeriod | null;
                    trailerUrl: string | null;
                    animeId: string;
                };
            } & {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                episodeNumber: number;
                title: string;
                synopsis: string | null;
                duration: number | null;
                thumbnailUrl: string | null;
                isPublished: boolean;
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
