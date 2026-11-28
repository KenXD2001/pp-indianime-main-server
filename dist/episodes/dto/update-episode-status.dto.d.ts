declare class AssetDto {
    quality: string;
    playlistUrl: string;
    fileSize?: number;
}
export declare class UpdateEpisodeStatusDto {
    processingStatus: string;
    assets?: AssetDto[];
    thumbnailUrl?: string;
}
export {};
