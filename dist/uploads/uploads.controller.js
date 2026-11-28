"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UploadsController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const swagger_1 = require("@nestjs/swagger");
const uploads_service_1 = require("./uploads.service");
const common_2 = require("../common");
const class_validator_1 = require("class-validator");
const MAX_IMAGE_SIZE = 10 * 1024 * 1024;
class PresignRequestDto {
    folder;
    filename;
    contentType;
    expiresIn;
}
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PresignRequestDto.prototype, "folder", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PresignRequestDto.prototype, "filename", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PresignRequestDto.prototype, "contentType", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], PresignRequestDto.prototype, "expiresIn", void 0);
let UploadsController = class UploadsController {
    uploadsService;
    constructor(uploadsService) {
        this.uploadsService = uploadsService;
    }
    async presignUpload(dto) {
        const allowedFolders = [
            'posters',
            'banners',
            'thumbnails',
            'previews',
            'original',
            'subtitles',
        ];
        if (!allowedFolders.includes(dto.folder)) {
            throw new common_1.BadRequestException(`Invalid folder. Allowed: ${allowedFolders.join(', ')}`);
        }
        if (!dto.filename || !dto.contentType) {
            throw new common_1.BadRequestException('filename and contentType are required');
        }
        return this.uploadsService.generatePresignedUrlAsync(dto.folder, dto.filename, dto.contentType, dto.expiresIn ?? 3600);
    }
    async uploadFile(file, folder) {
        if (!file) {
            throw new common_1.BadRequestException('No file uploaded');
        }
        const allowedFolders = [
            'posters',
            'banners',
            'thumbnails',
            'previews',
            'subtitles',
        ];
        if (!allowedFolders.includes(folder)) {
            throw new common_1.BadRequestException(`Invalid folder. Allowed: ${allowedFolders.join(', ')}`);
        }
        return this.uploadsService.uploadFile(file, folder);
    }
    async uploadMultiple(files, folder) {
        if (!files || files.length === 0) {
            throw new common_1.BadRequestException('No files uploaded');
        }
        return this.uploadsService.uploadMultiple(files, folder);
    }
    async deleteFile(url) {
        if (!url) {
            throw new common_1.BadRequestException('URL is required');
        }
        return this.uploadsService.deleteFile(url);
    }
};
exports.UploadsController = UploadsController;
__decorate([
    (0, common_1.Post)('presign'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get a presigned URL for direct-to-S3 upload (admin only)',
    }),
    (0, swagger_1.ApiBody)({ type: PresignRequestDto }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [PresignRequestDto]),
    __metadata("design:returntype", Promise)
], UploadsController.prototype, "presignUpload", null);
__decorate([
    (0, common_1.Post)(':folder'),
    (0, swagger_1.ApiOperation)({
        summary: 'Upload a single file via multipart (admin only, for small files)',
    }),
    (0, swagger_1.ApiConsumes)('multipart/form-data'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', {
        limits: { fileSize: MAX_IMAGE_SIZE },
    })),
    __param(0, (0, common_1.UploadedFile)()),
    __param(1, (0, common_1.Param)('folder')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], UploadsController.prototype, "uploadFile", null);
__decorate([
    (0, common_1.Post)(':folder/multiple'),
    (0, swagger_1.ApiOperation)({ summary: 'Upload multiple files (admin only)' }),
    (0, swagger_1.ApiConsumes)('multipart/form-data'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FilesInterceptor)('files', 10, {
        limits: { fileSize: MAX_IMAGE_SIZE },
    })),
    __param(0, (0, common_1.UploadedFiles)()),
    __param(1, (0, common_1.Param)('folder')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array, String]),
    __metadata("design:returntype", Promise)
], UploadsController.prototype, "uploadMultiple", null);
__decorate([
    (0, common_1.Delete)(),
    (0, swagger_1.ApiOperation)({ summary: 'Delete a file (admin only)' }),
    __param(0, (0, common_1.Body)('url')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], UploadsController.prototype, "deleteFile", null);
exports.UploadsController = UploadsController = __decorate([
    (0, swagger_1.ApiTags)('Uploads'),
    (0, common_1.Controller)('api/v1/uploads'),
    (0, common_1.UseGuards)(common_2.JwtAuthGuard, common_2.RolesGuard),
    (0, common_2.Roles)('ADMIN'),
    (0, swagger_1.ApiBearerAuth)(),
    __metadata("design:paramtypes", [uploads_service_1.UploadsService])
], UploadsController);
//# sourceMappingURL=uploads.controller.js.map