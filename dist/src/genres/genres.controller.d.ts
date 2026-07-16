import { GenresService } from './genres.service';
import { CreateGenreDto } from './dto/create-genre.dto';
import { UpdateGenreDto } from './dto/update-genre.dto';
export declare class GenresController {
    private readonly genresService;
    constructor(genresService: GenresService);
    create(createGenreDto: CreateGenreDto): Promise<{
        id: string;
        name: string;
        slug: string;
    }>;
    findAll(): Promise<({
        _count: {
            anime: number;
        };
    } & {
        id: string;
        name: string;
        slug: string;
    })[]>;
    findOne(id: string): Promise<{
        anime: ({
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
            genreId: string;
            animeId: string;
        })[];
    } & {
        id: string;
        name: string;
        slug: string;
    }>;
    update(id: string, updateGenreDto: UpdateGenreDto): Promise<{
        id: string;
        name: string;
        slug: string;
    }>;
    remove(id: string): Promise<{
        id: string;
        name: string;
        slug: string;
    }>;
}
