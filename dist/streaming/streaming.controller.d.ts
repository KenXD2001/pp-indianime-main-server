import { StreamingService } from './streaming.service';
import { GeneratePlaybackTokenDto } from './dto/generate-playback-token.dto';
import { AuthenticatedUser } from '../common';
export declare class StreamingController {
    private readonly streamingService;
    constructor(streamingService: StreamingService);
    generatePlaybackToken(user: AuthenticatedUser, dto: GeneratePlaybackTokenDto): Promise<import("./streaming.service").PlaybackInfo>;
    getEpisodePlayback(user: AuthenticatedUser, id: string): Promise<{
        episode: {
            season: {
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
                episodes: {
                    title: string;
                    id: string;
                    episodeNumber: number;
                }[];
            } & {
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
            };
            assets: {
                id: string;
                createdAt: Date;
                quality: string;
                playlistUrl: string;
                fileSize: number | null;
                episodeId: string;
            }[];
            subtitles: {
                id: string;
                createdAt: Date;
                episodeId: string;
                language: string;
                label: string;
                fileUrl: string;
            }[];
        } & {
            title: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            isPublished: boolean;
            synopsis: string | null;
            episodeNumber: number;
            duration: number | null;
            thumbnailUrl: string | null;
            processingStatus: import(".prisma/client").$Enums.ProcessingStatus;
            seasonId: string;
        };
        nextEpisode: {
            title: string;
            id: string;
            episodeNumber: number;
        } | null;
    }>;
}
