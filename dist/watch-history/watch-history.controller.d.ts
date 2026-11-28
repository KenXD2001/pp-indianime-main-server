import { WatchHistoryService } from './watch-history.service';
import { RecordWatchDto } from './dto/record-watch.dto';
import { AuthenticatedUser } from '../common';
export declare class WatchHistoryController {
    private readonly watchHistoryService;
    constructor(watchHistoryService: WatchHistoryService);
    recordWatch(user: AuthenticatedUser, recordWatchDto: RecordWatchDto): Promise<{
        id: string;
        duration: number;
        episodeId: string;
        progress: number;
        percentage: number;
        watchedAt: Date;
        userId: string;
    }>;
    getHistory(user: AuthenticatedUser, page?: string, limit?: string): Promise<{
        history: ({
            episode: {
                season: {
                    anime: {
                        type: string | null;
                        format: import(".prisma/client").$Enums.AnimeFormat | null;
                        title: string;
                        id: string;
                        createdAt: Date;
                        updatedAt: Date;
                        isPublished: boolean;
                        totalEpisodes: number | null;
                        synopsis: string | null;
                        posterUrl: string | null;
                        bannerUrl: string | null;
                        releaseDate: Date | null;
                        seasonYear: number | null;
                        averageRating: number | null;
                        status: string | null;
                        source: import(".prisma/client").$Enums.AnimeSource | null;
                        countryOfOrigin: import(".prisma/client").$Enums.CountryOfOrigin | null;
                        studioId: string | null;
                    };
                } & {
                    title: string | null;
                    id: string;
                    createdAt: Date;
                    updatedAt: Date;
                    synopsis: string | null;
                    posterUrl: string | null;
                    seasonYear: number | null;
                    order: number;
                    animeId: string;
                    seasonPeriod: import(".prisma/client").$Enums.SeasonPeriod | null;
                    trailerUrl: string | null;
                };
            } & {
                title: string;
                id: string;
                createdAt: Date;
                updatedAt: Date;
                isPublished: boolean;
                synopsis: string | null;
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
    removeFromHistory(user: AuthenticatedUser, episodeId: string): Promise<{
        id: string;
        duration: number;
        episodeId: string;
        progress: number;
        percentage: number;
        watchedAt: Date;
        userId: string;
    }>;
    clearHistory(user: AuthenticatedUser): Promise<import(".prisma/client").Prisma.BatchPayload>;
}
