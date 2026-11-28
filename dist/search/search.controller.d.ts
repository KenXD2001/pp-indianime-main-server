import { SearchService } from './search.service';
export declare class SearchController {
    private readonly searchService;
    constructor(searchService: SearchService);
    search(q?: string, genre?: string, studio?: string, year?: string, status?: string, sort?: string, page?: string, limit?: string): Promise<{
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
}
