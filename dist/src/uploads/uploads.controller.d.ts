import { UploadsService } from './uploads.service';
declare class PresignRequestDto {
    folder: string;
    filename: string;
    contentType: string;
    expiresIn?: number;
}
export declare class UploadsController {
    private readonly uploadsService;
    constructor(uploadsService: UploadsService);
    presignUpload(dto: PresignRequestDto): Promise<import("./uploads.service").PresignedUrlResult>;
    uploadFile(file: Express.Multer.File, folder: string): Promise<import("./uploads.service").UploadResult>;
    uploadMultiple(files: Express.Multer.File[], folder: string): Promise<import("./uploads.service").UploadResult[]>;
    deleteFile(url: string): Promise<{
        deleted: boolean;
    }>;
}
export {};
