import { PrismaService } from '../database/prisma.service';
export declare class ContinueWatchingService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    updateProgress(userId: string, episodeId: string, progress: number, duration: number): Promise<{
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
    getContinueWatching(userId: string): Promise<({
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
    remove(userId: string, episodeId: string): Promise<{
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
