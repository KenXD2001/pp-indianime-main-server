import { ContinueWatchingService } from './continue-watching.service';
import { AuthenticatedUser } from '../common';
declare class UpdateProgressDto {
    episodeId: string;
    progress: number;
    duration: number;
}
export declare class ContinueWatchingController {
    private readonly continueWatchingService;
    constructor(continueWatchingService: ContinueWatchingService);
    updateProgress(user: AuthenticatedUser, dto: UpdateProgressDto): Promise<{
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
    getContinueWatching(user: AuthenticatedUser): Promise<({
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
        createdAt: Date;
        updatedAt: Date;
        duration: number;
        episodeId: string;
        progress: number;
        percentage: number;
        userId: string;
        isCompleted: boolean;
    })[]>;
    remove(user: AuthenticatedUser, episodeId: string): Promise<{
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
