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
                episodes: {
                    id: string;
                    title: string;
                    episodeNumber: number;
                }[];
            } & {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                title: string;
                synopsis: string | null;
                order: number;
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
            title: string;
            synopsis: string | null;
            isPublished: boolean;
            episodeNumber: number;
            duration: number | null;
            thumbnailUrl: string | null;
            processingStatus: import(".prisma/client").$Enums.ProcessingStatus;
            seasonId: string;
        };
        nextEpisode: {
            id: string;
            title: string;
            episodeNumber: number;
        } | null;
    }>;
}
