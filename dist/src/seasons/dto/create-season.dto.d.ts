import { SeasonPeriod } from '@prisma/client';
export declare class CreateSeasonDto {
    title?: string;
    synopsis?: string;
    order?: number;
    seasonPeriod?: SeasonPeriod;
    seasonYear?: number;
    posterUrl?: string;
    trailerUrl?: string;
}
