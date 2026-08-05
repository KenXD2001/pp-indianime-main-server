import { AnimeFormat, AnimeSource, CountryOfOrigin } from '@prisma/client';
export declare class CreateAnimeDto {
    title: string;
    synopsis?: string;
    posterUrl?: string;
    bannerUrl?: string;
    type?: string;
    format?: AnimeFormat;
    releaseDate?: string;
    seasonYear?: number;
    totalEpisodes?: number;
    averageRating?: number;
    status?: string;
    source?: AnimeSource;
    countryOfOrigin?: CountryOfOrigin;
    genreIds?: string[];
    tagIds?: string[];
    studioId?: string;
}
