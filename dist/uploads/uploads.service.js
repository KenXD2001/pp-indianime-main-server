"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var UploadsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.UploadsService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const client_s3_1 = require("@aws-sdk/client-s3");
const s3_request_presigner_1 = require("@aws-sdk/s3-request-presigner");
const crypto = __importStar(require("crypto"));
const path = __importStar(require("path"));
let UploadsService = UploadsService_1 = class UploadsService {
    configService;
    logger = new common_1.Logger(UploadsService_1.name);
    s3;
    bucket;
    s3PublicUrl;
    constructor(configService) {
        this.configService = configService;
        this.bucket = this.configService.get('S3_BUCKET', 'indianime-media');
        this.s3PublicUrl = this.configService.get('S3_PUBLIC_URL', '');
        this.s3 = new client_s3_1.S3Client({
            endpoint: this.configService.get('S3_ENDPOINT', 'http://localhost:4566'),
            region: this.configService.get('S3_REGION', 'us-east-1'),
            credentials: {
                accessKeyId: this.configService.get('S3_ACCESS_KEY', 'test'),
                secretAccessKey: this.configService.get('S3_SECRET_KEY', 'test'),
            },
            forcePathStyle: true,
        });
        this.logger.log(`S3 client initialized for bucket: ${this.bucket}`);
    }
    generatePresignedUrl(folder, filename, contentType, expiresIn = 3600) {
        const ext = path.extname(filename) || this.extFromMime(contentType);
        const uniqueName = `${crypto.randomUUID()}${ext}`;
        const key = `${folder}/${uniqueName}`;
        const command = new client_s3_1.PutObjectCommand({
            Bucket: this.bucket,
            Key: key,
            ContentType: contentType,
        });
        (0, s3_request_presigner_1.getSignedUrl)(this.s3, command, { expiresIn })
            .then(() => {
            this.logger.log(`Generated presigned URL for s3://${this.bucket}/${key} (expires in ${expiresIn}s)`);
        })
            .catch((err) => {
            this.logger.error(`Failed to generate presigned URL: ${err instanceof Error ? err.message : String(err)}`);
        });
        const publicUrl = `${this.s3PublicUrl}/${key}`;
        const expiresAt = new Date(Date.now() + expiresIn * 1000).toISOString();
        return {
            uploadUrl: '',
            key,
            publicUrl,
            expiresAt,
        };
    }
    async generatePresignedUrlAsync(folder, filename, contentType, expiresIn = 3600) {
        const ext = path.extname(filename) || this.extFromMime(contentType);
        const uniqueName = `${crypto.randomUUID()}${ext}`;
        const key = `${folder}/${uniqueName}`;
        const command = new client_s3_1.PutObjectCommand({
            Bucket: this.bucket,
            Key: key,
            ContentType: contentType,
        });
        const uploadUrl = await (0, s3_request_presigner_1.getSignedUrl)(this.s3, command, { expiresIn });
        this.logger.log(`Generated presigned URL for s3://${this.bucket}/${key} (expires in ${expiresIn}s)`);
        const publicUrl = this.s3PublicUrl ? `${this.s3PublicUrl}/${key}` : '';
        const expiresAt = new Date(Date.now() + expiresIn * 1000).toISOString();
        return { uploadUrl, key, publicUrl, expiresAt };
    }
    async uploadFile(file, folder) {
        const ext = path.extname(file.originalname);
        const uniqueName = `${crypto.randomUUID()}${ext}`;
        const key = `${folder}/${uniqueName}`;
        this.logger.log(`Uploading file to s3://${this.bucket}/${key}`);
        await this.s3.send(new client_s3_1.PutObjectCommand({
            Bucket: this.bucket,
            Key: key,
            Body: file.buffer,
            ContentType: file.mimetype,
            ContentLength: file.size,
        }));
        const url = this.s3PublicUrl ? `${this.s3PublicUrl}/${key}` : '';
        this.logger.log(`Uploaded: ${key} (${file.size} bytes)`);
        return {
            url,
            key,
            filename: uniqueName,
            size: file.size,
            mimetype: file.mimetype,
        };
    }
    async uploadMultiple(files, folder) {
        const uploads = await Promise.all(files.map((file) => this.uploadFile(file, folder)));
        return uploads;
    }
    async deleteFile(url) {
        try {
            const key = this.urlToKey(url);
            this.logger.log(`Deleting s3://${this.bucket}/${key}`);
            await this.s3.send(new client_s3_1.DeleteObjectCommand({
                Bucket: this.bucket,
                Key: key,
            }));
            return { deleted: true };
        }
        catch (error) {
            this.logger.error(`Failed to delete file: ${url}`, error);
            return { deleted: false };
        }
    }
    async getSignedDownloadUrl(key, expiresIn = 3600) {
        const command = new client_s3_1.GetObjectCommand({
            Bucket: this.bucket,
            Key: key,
        });
        return (0, s3_request_presigner_1.getSignedUrl)(this.s3, command, { expiresIn });
    }
    urlToKey(url) {
        if (this.s3PublicUrl && url.startsWith(this.s3PublicUrl)) {
            return url.slice(this.s3PublicUrl.length + 1);
        }
        const bucketIndex = url.indexOf(`${this.bucket}/`);
        if (bucketIndex !== -1) {
            return url.slice(bucketIndex + this.bucket.length + 1);
        }
        return url.replace(/^\//, '');
    }
    extFromMime(contentType) {
        const mimeMap = {
            'video/mp4': '.mp4',
            'video/x-matroska': '.mkv',
            'video/webm': '.webm',
            'video/x-msvideo': '.avi',
            'image/jpeg': '.jpg',
            'image/png': '.png',
            'image/webp': '.webp',
            'application/x-subrip': '.srt',
            'text/vtt': '.vtt',
            'text/x-ssa': '.ass',
        };
        return mimeMap[contentType.toLowerCase()] || '.bin';
    }
};
exports.UploadsService = UploadsService;
exports.UploadsService = UploadsService = UploadsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], UploadsService);
//# sourceMappingURL=uploads.service.js.map