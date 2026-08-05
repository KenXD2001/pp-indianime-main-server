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
