import { PrismaService } from '../database/prisma.service';
import { CreateTagDto } from './dto/create-tag.dto';
import { UpdateTagDto } from './dto/update-tag.dto';
export declare class TagsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(createTagDto: CreateTagDto): Promise<{
        id: string;
        name: string;
        slug: string;
    }>;
    findAll(): Promise<({
        _count: {
            animeTags: number;
        };
    } & {
        id: string;
        name: string;
        slug: string;
    })[]>;
    findOne(id: string): Promise<{
        animeTags: ({
            anime: {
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
            tagId: string;
            animeId: string;
        })[];
    } & {
        id: string;
        name: string;
        slug: string;
    }>;
    update(id: string, updateTagDto: UpdateTagDto): Promise<{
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
