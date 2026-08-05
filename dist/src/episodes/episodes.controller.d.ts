import { EpisodesService } from './episodes.service';
import { CreateEpisodeDto } from './dto/create-episode.dto';
import { UpdateEpisodeDto } from './dto/update-episode.dto';
export declare class EpisodesController {
    private readonly episodesService;
    constructor(episodesService: EpisodesService);
    create(seasonId: string, createEpisodeDto: CreateEpisodeDto): Promise<{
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
    findAll(seasonId: string): Promise<({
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
    findOne(id: string): Promise<{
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
    update(id: string, updateEpisodeDto: UpdateEpisodeDto): Promise<{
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
    togglePublish(id: string): Promise<{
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
    remove(id: string): Promise<{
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
}
