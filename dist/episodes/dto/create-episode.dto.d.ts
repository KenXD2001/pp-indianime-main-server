import { ProcessingStatus } from '@prisma/client';
export declare class CreateEpisodeDto {
    episodeNumber: number;
    title: string;
    synopsis?: string;
    duration?: number;
    thumbnailUrl?: string;
    processingStatus?: ProcessingStatus;
}
