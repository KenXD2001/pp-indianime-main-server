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
