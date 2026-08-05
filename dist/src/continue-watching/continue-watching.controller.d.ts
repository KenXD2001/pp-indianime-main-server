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
