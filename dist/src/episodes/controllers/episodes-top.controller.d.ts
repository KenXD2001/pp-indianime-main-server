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
                studio: {
                    id: string;
                    name: string;
                    logoUrl: string | null;
                    website: string | null;
                } | null;
            } & {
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
        episodeNumber: number;
        title: string;
        synopsis: string | null;
        duration: number | null;
        thumbnailUrl: string | null;
        isPublished: boolean;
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
