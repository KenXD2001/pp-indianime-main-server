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
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateEpisodeStatusDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const swagger_1 = require("@nestjs/swagger");
class AssetDto {
    quality;
    playlistUrl;
    fileSize;
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: '720' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AssetDto.prototype, "quality", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'https://s3.../processed/ep1/720/master.m3u8' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AssetDto.prototype, "playlistUrl", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 524288000 }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], AssetDto.prototype, "fileSize", void 0);
class UpdateEpisodeStatusDto {
    processingStatus;
    assets;
    thumbnailUrl;
}
exports.UpdateEpisodeStatusDto = UpdateEpisodeStatusDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'COMPLETED',
        enum: ['PENDING', 'PROCESSING', 'COMPLETED', 'FAILED'],
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateEpisodeStatusDto.prototype, "processingStatus", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: [AssetDto] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => AssetDto),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], UpdateEpisodeStatusDto.prototype, "assets", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 'https://s3.../thumbnails/ep1/thumbnail.jpg',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateEpisodeStatusDto.prototype, "thumbnailUrl", void 0);
//# sourceMappingURL=update-episode-status.dto.js.map