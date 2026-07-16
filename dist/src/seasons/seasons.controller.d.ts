import { SeasonsService } from './seasons.service';
import { CreateSeasonDto } from './dto/create-season.dto';
import { UpdateSeasonDto } from './dto/update-season.dto';
export declare class SeasonsController {
    private readonly seasonsService;
    constructor(seasonsService: SeasonsService);
    create(animeId: string, createSeasonDto: CreateSeasonDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        synopsis: string | null;
        order: number;
        animeId: string;
    }>;
    findAll(animeId: string): Promise<({
        episodes: {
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
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        synopsis: string | null;
        order: number;
        animeId: string;
    })[]>;
    findOne(id: string): Promise<{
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
        episodes: {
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
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        synopsis: string | null;
        order: number;
        animeId: string;
    }>;
    update(id: string, updateSeasonDto: UpdateSeasonDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        synopsis: string | null;
        order: number;
        animeId: string;
    }>;
    remove(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        synopsis: string | null;
        order: number;
        animeId: string;
    }>;
}
