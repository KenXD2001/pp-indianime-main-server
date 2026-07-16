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
        title: string;
        synopsis: string | null;
        isPublished: boolean;
        episodeNumber: number;
        duration: number | null;
        thumbnailUrl: string | null;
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
        title: string;
        synopsis: string | null;
        isPublished: boolean;
        episodeNumber: number;
        duration: number | null;
        thumbnailUrl: string | null;
        processingStatus: import(".prisma/client").$Enums.ProcessingStatus;
        seasonId: string;
    })[]>;
    findOne(id: string): Promise<{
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
        title: string;
        synopsis: string | null;
        isPublished: boolean;
        episodeNumber: number;
        duration: number | null;
        thumbnailUrl: string | null;
        processingStatus: import(".prisma/client").$Enums.ProcessingStatus;
        seasonId: string;
    }>;
    update(id: string, updateEpisodeDto: UpdateEpisodeDto): Promise<{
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
    }>;
    remove(id: string): Promise<{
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
    }>;
}
