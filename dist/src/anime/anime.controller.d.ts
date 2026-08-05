import { AnimeService } from './anime.service';
import { CreateAnimeDto } from './dto/create-anime.dto';
import { UpdateAnimeDto } from './dto/update-anime.dto';
export declare class AnimeController {
    private readonly animeService;
    constructor(animeService: AnimeService);
    create(createAnimeDto: CreateAnimeDto): Promise<{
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
        tags: ({
            tag: {
                id: string;
                name: string;
                slug: string;
            };
        } & {
            id: string;
            tagId: string;
            animeId: string;
        })[];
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
    }>;
    findAll(page?: string, limit?: string, search?: string, genreId?: string, tagId?: string, format?: string, source?: string, countryOfOrigin?: string, seasonYear?: string, seasonPeriod?: string, status?: string, studioId?: string, sort?: string, isPublished?: string): Promise<{
        anime: ({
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
            tags: ({
                tag: {
                    id: string;
                    name: string;
                    slug: string;
                };
            } & {
                id: string;
                tagId: string;
                animeId: string;
            })[];
            seasons: {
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
            }[];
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
        })[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    }>;
    findFeatured(): Promise<({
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
        tags: ({
            tag: {
                id: string;
                name: string;
                slug: string;
            };
        } & {
            id: string;
            tagId: string;
            animeId: string;
        })[];
        seasons: ({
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
        })[];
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
    })[]>;
    findTrending(limit?: string): Promise<({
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
        tags: ({
            tag: {
                id: string;
                name: string;
                slug: string;
            };
        } & {
            id: string;
            tagId: string;
            animeId: string;
        })[];
        seasons: {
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
        }[];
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
    })[]>;
    findUpcoming(limit?: string): Promise<({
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
        tags: ({
            tag: {
                id: string;
                name: string;
                slug: string;
            };
        } & {
            id: string;
            tagId: string;
            animeId: string;
        })[];
        seasons: {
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
        }[];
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
    })[]>;
    findCurrentSeason(limit?: string): Promise<({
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
        tags: ({
            tag: {
                id: string;
                name: string;
                slug: string;
            };
        } & {
            id: string;
            tagId: string;
            animeId: string;
        })[];
        seasons: {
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
        }[];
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
    })[]>;
    findOne(id: string): Promise<{
        completionPercentage: number | null;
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
        tags: ({
            tag: {
                id: string;
                name: string;
                slug: string;
            };
        } & {
            id: string;
            tagId: string;
            animeId: string;
        })[];
        seasons: ({
            episodes: ({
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
            })[];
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
        })[];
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
    }>;
    update(id: string, updateAnimeDto: UpdateAnimeDto): Promise<{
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
        tags: ({
            tag: {
                id: string;
                name: string;
                slug: string;
            };
        } & {
            id: string;
            tagId: string;
            animeId: string;
        })[];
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
    }>;
    remove(id: string): Promise<{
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
    }>;
    togglePublish(id: string): Promise<{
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
    }>;
}
