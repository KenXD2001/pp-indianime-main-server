import { EpisodesService } from '../episodes.service';
import { UpdateEpisodeStatusDto } from '../dto/update-episode-status.dto';
declare class CreateSubtitleDto {
    language: string;
    label: string;
    fileUrl: string;
}
declare class TriggerProcessingDto {
    videoUrl: string;
}
export declare class EpisodesTopController {
    private readonly episodesService;
    constructor(episodesService: EpisodesService);
    findRecent(limit?: string): Promise<({
        season: {
            anime: {
                studio: {
                    id: string;
                    name: string;
                    logoUrl: string | null;
                    website: string | null;
                } | null;
                genres: ({
                    genre: {
                        id: string;
                        name: string;
                        slug: string;
                    };
                } & {
                    id: string;
                    genreId: string;
                    animeId: string;
                })[];
            } & {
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
    })[]>;
    triggerProcessing(id: string, dto: TriggerProcessingDto): Promise<{
        jobId: `${string}-${string}-${string}-${string}-${string}`;
        status: string;
        message: string;
    }>;
    updateStatus(id: string, dto: UpdateEpisodeStatusDto): Promise<{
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
    }>;
    addSubtitle(id: string, dto: CreateSubtitleDto): Promise<{
        id: string;
        createdAt: Date;
        episodeId: string;
        language: string;
        label: string;
        fileUrl: string;
    }>;
    removeSubtitle(id: string, subtitleId: string): Promise<{
        id: string;
        createdAt: Date;
        episodeId: string;
        language: string;
        label: string;
        fileUrl: string;
    }>;
}
export {};
