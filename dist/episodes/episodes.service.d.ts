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
    findOne(id: string): Promise<{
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
    update(id: string, updateEpisodeDto: UpdateEpisodeDto): Promise<{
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
    remove(id: string): Promise<{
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
    togglePublish(id: string): Promise<{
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
    findRecent(limit?: number): Promise<({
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
