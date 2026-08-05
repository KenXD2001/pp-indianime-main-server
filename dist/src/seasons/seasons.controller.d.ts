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
        title: string | null;
        synopsis: string | null;
        seasonYear: number | null;
        posterUrl: string | null;
        order: number;
        seasonPeriod: import(".prisma/client").$Enums.SeasonPeriod | null;
        trailerUrl: string | null;
        animeId: string;
    }>;
    findAll(animeId: string): Promise<({
        episodes: {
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
        }[];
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
    })[]>;
    findOne(id: string): Promise<{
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
        episodes: {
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
        }[];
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
    }>;
    update(id: string, updateSeasonDto: UpdateSeasonDto): Promise<{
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
    }>;
    remove(id: string): Promise<{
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
    }>;
}
