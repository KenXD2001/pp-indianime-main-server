import { SeasonsService } from './seasons.service';
import { CreateSeasonDto } from './dto/create-season.dto';
import { UpdateSeasonDto } from './dto/update-season.dto';
export declare class SeasonsController {
    private readonly seasonsService;
    constructor(seasonsService: SeasonsService);
    create(animeId: string, createSeasonDto: CreateSeasonDto): Promise<{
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
    }>;
    findAll(animeId: string): Promise<({
        episodes: {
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
        }[];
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
    })[]>;
    findOne(id: string): Promise<{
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
        episodes: {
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
        }[];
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
    }>;
    update(id: string, updateSeasonDto: UpdateSeasonDto): Promise<{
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
    }>;
    remove(id: string): Promise<{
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
    }>;
}
