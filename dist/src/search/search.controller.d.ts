import { SearchService } from './search.service';
export declare class SearchController {
    private readonly searchService;
    constructor(searchService: SearchService);
    search(q?: string, genre?: string, studio?: string, year?: string, status?: string, sort?: string, page?: string, limit?: string): Promise<{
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
}
