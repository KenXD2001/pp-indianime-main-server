import { WatchHistoryService } from './watch-history.service';
import { RecordWatchDto } from './dto/record-watch.dto';
export declare class WatchHistoryController {
    private readonly watchHistoryService;
    constructor(watchHistoryService: WatchHistoryService);
    recordWatch(user: any, recordWatchDto: RecordWatchDto): Promise<{
        id: string;
        duration: number;
        episodeId: string;
        progress: number;
        percentage: number;
        watchedAt: Date;
        userId: string;
    }>;
    getHistory(user: any, page?: string, limit?: string): Promise<{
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
    removeFromHistory(user: any, episodeId: string): Promise<{
        id: string;
        duration: number;
        episodeId: string;
        progress: number;
        percentage: number;
        watchedAt: Date;
        userId: string;
    }>;
    clearHistory(user: any): Promise<import(".prisma/client").Prisma.BatchPayload>;
}
