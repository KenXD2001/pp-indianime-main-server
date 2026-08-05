import { StudiosService } from './studios.service';
import { CreateStudioDto } from './dto/create-studio.dto';
import { UpdateStudioDto } from './dto/update-studio.dto';
export declare class StudiosController {
    private readonly studiosService;
    constructor(studiosService: StudiosService);
    create(createStudioDto: CreateStudioDto): Promise<{
        id: string;
        name: string;
        logoUrl: string | null;
        website: string | null;
    }>;
    findAll(): Promise<({
        _count: {
            anime: number;
        };
    } & {
        id: string;
        name: string;
        logoUrl: string | null;
        website: string | null;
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
        }[];
    } & {
        id: string;
        name: string;
        logoUrl: string | null;
        website: string | null;
    }>;
    update(id: string, updateStudioDto: UpdateStudioDto): Promise<{
        id: string;
        name: string;
        logoUrl: string | null;
        website: string | null;
    }>;
    remove(id: string): Promise<{
        id: string;
        name: string;
        logoUrl: string | null;
        website: string | null;
    }>;
}
