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
    } & {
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
    }>;
    findAll(page?: string, limit?: string, search?: string, genreId?: string): Promise<{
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
            seasons: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                title: string;
                synopsis: string | null;
                order: number;
                animeId: string;
            }[];
        } & {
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
        })[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    }>;
    findOne(id: string): Promise<{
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
        seasons: ({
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
        })[];
    } & {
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
    } & {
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
    }>;
    remove(id: string): Promise<{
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
    }>;
    togglePublish(id: string): Promise<{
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
    }>;
}
