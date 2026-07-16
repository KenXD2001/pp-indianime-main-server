import { ConfigService } from '@nestjs/config';
export interface UploadResult {
    url: string;
    filename: string;
    size: number;
    mimetype: string;
}
export declare class UploadsService {
    private readonly configService;
    private readonly logger;
    constructor(configService: ConfigService);
    uploadFile(file: Express.Multer.File, folder: string): Promise<UploadResult>;
    uploadMultiple(files: Express.Multer.File[], folder: string): Promise<UploadResult[]>;
    deleteFile(url: string): Promise<{
        deleted: boolean;
    }>;
}
