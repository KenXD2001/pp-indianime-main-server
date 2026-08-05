import { StreamingService } from './streaming.service';
import { GeneratePlaybackTokenDto } from './dto/generate-playback-token.dto';
export declare class StreamingController {
    private readonly streamingService;
    constructor(streamingService: StreamingService);
    generatePlaybackToken(user: any, dto: GeneratePlaybackTokenDto): Promise<import("./streaming.service").PlaybackInfo>;
    getEpisodePlayback(user: any, id: string): Promise<{
        episode: {
            season: {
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
                episodes: {
                    id: string;
                    episodeNumber: number;
                    title: string;
                }[];
            } & {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                title: string | null;
                synopsis: string | null;
                seasonYear: number | null;
                posterUrl: string | null;
                order: number;
                seasonPeriod: import(".prisma/client").$Enums.SeasonPeriod | null;
                trailerUrl: string | null;
                animeId: string;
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
            id: string;
            createdAt: Date;
            updatedAt: Date;
            episodeNumber: number;
            title: string;
            synopsis: string | null;
            duration: number | null;
            thumbnailUrl: string | null;
            isPublished: boolean;
            processingStatus: import(".prisma/client").$Enums.ProcessingStatus;
            seasonId: string;
        };
        nextEpisode: {
            id: string;
            episodeNumber: number;
            title: string;
        } | null;
    }>;
}
