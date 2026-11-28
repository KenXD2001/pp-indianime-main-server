import { AnimeService } from './anime.service';
import { CreateAnimeDto } from './dto/create-anime.dto';
import { UpdateAnimeDto } from './dto/update-anime.dto';
import { SetRelationsDto } from './dto/set-relations.dto';
export declare class AnimeController {
    private readonly animeService;
    constructor(animeService: AnimeService);
    create(createAnimeDto: CreateAnimeDto): Promise<{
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
    }>;
    findAll(page?: string, limit?: string, search?: string, genreId?: string, tagId?: string, format?: string, source?: string, countryOfOrigin?: string, seasonYear?: string, seasonPeriod?: string, status?: string, studioId?: string, sort?: string, isPublished?: string): Promise<{
        anime: ({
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
            seasons: {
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
            }[];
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
        })[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    }>;
    findFeatured(): Promise<({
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
        seasons: ({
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
    })[]>;
    findTrending(limit?: string): Promise<({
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
        seasons: {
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
        }[];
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
    })[]>;
    findUpcoming(limit?: string): Promise<({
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
        seasons: {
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
        }[];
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
    })[]>;
    findCurrentSeason(limit?: string): Promise<({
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
        seasons: {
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
        }[];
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
    })[]>;
    findOne(id: string): Promise<{
        completionPercentage: number | null;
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
        relations: ({
            relatedAnime: {
                type: string | null;
                format: import(".prisma/client").$Enums.AnimeFormat | null;
                title: string;
                id: string;
                totalEpisodes: number | null;
                posterUrl: string | null;
                bannerUrl: string | null;
                releaseDate: Date | null;
                seasonYear: number | null;
                averageRating: number | null;
                status: string | null;
                countryOfOrigin: import(".prisma/client").$Enums.CountryOfOrigin | null;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            relatedAnimeId: string;
            relation: import(".prisma/client").$Enums.RelationType;
            order: number;
            animeId: string;
        })[];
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
            })[];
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
        })[];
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
    }>;
    getRelations(id: string): Promise<{
        relations: ({
            id: string;
            relation: import(".prisma/client").$Enums.RelationType;
            order: number;
            direction: "outgoing";
            anime: {
                type: string | null;
                format: import(".prisma/client").$Enums.AnimeFormat | null;
                title: string;
                id: string;
                totalEpisodes: number | null;
                posterUrl: string | null;
                bannerUrl: string | null;
                releaseDate: Date | null;
                seasonYear: number | null;
                averageRating: number | null;
                status: string | null;
                countryOfOrigin: import(".prisma/client").$Enums.CountryOfOrigin | null;
            };
        } | {
            id: string;
            relation: import(".prisma/client").$Enums.RelationType;
            order: number;
            direction: "incoming";
            anime: {
                type: string | null;
                format: import(".prisma/client").$Enums.AnimeFormat | null;
                title: string;
                id: string;
                totalEpisodes: number | null;
                posterUrl: string | null;
                bannerUrl: string | null;
                releaseDate: Date | null;
                seasonYear: number | null;
                averageRating: number | null;
                status: string | null;
                countryOfOrigin: import(".prisma/client").$Enums.CountryOfOrigin | null;
            };
        })[];
    }>;
    setRelations(id: string, setRelationsDto: SetRelationsDto): Promise<({
        relatedAnime: {
            type: string | null;
            format: import(".prisma/client").$Enums.AnimeFormat | null;
            title: string;
            id: string;
            totalEpisodes: number | null;
            posterUrl: string | null;
            bannerUrl: string | null;
            releaseDate: Date | null;
            seasonYear: number | null;
            averageRating: number | null;
            status: string | null;
            countryOfOrigin: import(".prisma/client").$Enums.CountryOfOrigin | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        relatedAnimeId: string;
        relation: import(".prisma/client").$Enums.RelationType;
        order: number;
        animeId: string;
    })[]>;
    update(id: string, updateAnimeDto: UpdateAnimeDto): Promise<{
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
    }>;
    remove(id: string): Promise<{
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
    }>;
    togglePublish(id: string): Promise<{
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
    }>;
}
