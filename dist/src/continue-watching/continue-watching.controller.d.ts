import { ContinueWatchingService } from './continue-watching.service';
declare class UpdateProgressDto {
    episodeId: string;
    progress: number;
    duration: number;
}
export declare class ContinueWatchingController {
    private readonly continueWatchingService;
    constructor(continueWatchingService: ContinueWatchingService);
    updateProgress(user: any, dto: UpdateProgressDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        duration: number;
        episodeId: string;
        progress: number;
        percentage: number;
        userId: string;
        isCompleted: boolean;
    }>;
    getContinueWatching(user: any): Promise<({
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
        createdAt: Date;
        updatedAt: Date;
        duration: number;
        episodeId: string;
        progress: number;
        percentage: number;
        userId: string;
        isCompleted: boolean;
    })[]>;
    remove(user: any, episodeId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        duration: number;
        episodeId: string;
        progress: number;
        percentage: number;
        userId: string;
        isCompleted: boolean;
    }>;
}
export {};
