import { ConfigService } from '@nestjs/config';
export interface UploadResult {
    url: string;
    key: string;
    filename: string;
    size: number;
    mimetype: string;
}
export interface PresignedUrlResult {
    uploadUrl: string;
    key: string;
    publicUrl: string;
    expiresAt: string;
}
export declare class UploadsService {
    private readonly configService;
    private readonly logger;
    private readonly s3;
    private readonly bucket;
    private readonly s3PublicUrl;
    constructor(configService: ConfigService);
    generatePresignedUrl(folder: string, filename: string, contentType: string, expiresIn?: number): PresignedUrlResult;
    generatePresignedUrlAsync(folder: string, filename: string, contentType: string, expiresIn?: number): Promise<PresignedUrlResult>;
    uploadFile(file: Express.Multer.File, folder: string): Promise<UploadResult>;
    uploadMultiple(files: Express.Multer.File[], folder: string): Promise<UploadResult[]>;
    deleteFile(url: string): Promise<{
        deleted: boolean;
    }>;
    getSignedDownloadUrl(key: string, expiresIn?: number): Promise<string>;
    private urlToKey;
    private extFromMime;
}
