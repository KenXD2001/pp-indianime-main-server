import { UploadsService } from './uploads.service';
export declare class UploadsController {
    private readonly uploadsService;
    constructor(uploadsService: UploadsService);
    uploadFile(file: Express.Multer.File, folder: string): Promise<import("./uploads.service").UploadResult>;
    uploadMultiple(files: Express.Multer.File[], folder: string): Promise<import("./uploads.service").UploadResult[]>;
    deleteFile(url: string): Promise<{
        deleted: boolean;
    }>;
}
