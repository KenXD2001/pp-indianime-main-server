import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../database/prisma.service';
import { CreateEpisodeDto } from './dto/create-episode.dto';
import { UpdateEpisodeDto } from './dto/update-episode.dto';
export declare class EpisodesService {
    private readonly prisma;
    private readonly configService;
    private readonly logger;
    constructor(prisma: PrismaService, configService: ConfigService);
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
    findAllBySeason(seasonId: string): Promise<({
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
    findRecent(limit?: number): Promise<({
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
    updateProcessingStatus(id: string, dto: {
        processingStatus: string;
        assets?: {
            quality: string;
            playlistUrl: string;
            fileSize?: number;
        }[];
        thumbnailUrl?: string;
    }): Promise<{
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
    addSubtitle(episodeId: string, dto: {
        language: string;
        label: string;
        fileUrl: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        episodeId: string;
        language: string;
        label: string;
        fileUrl: string;
    }>;
    removeSubtitle(episodeId: string, subtitleId: string): Promise<{
        id: string;
        createdAt: Date;
        episodeId: string;
        language: string;
        label: string;
        fileUrl: string;
    }>;
    triggerProcessing(episodeId: string, videoUrl: string): Promise<{
        jobId: `${string}-${string}-${string}-${string}-${string}`;
        status: string;
        message: string;
    }>;
}
