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
exports.EpisodesTopController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const episodes_service_1 = require("../episodes.service");
const update_episode_status_dto_1 = require("../dto/update-episode-status.dto");
const common_2 = require("../../common");
const class_validator_1 = require("class-validator");
class CreateSubtitleDto {
    language;
    label;
    fileUrl;
}
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateSubtitleDto.prototype, "language", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateSubtitleDto.prototype, "label", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateSubtitleDto.prototype, "fileUrl", void 0);
class TriggerProcessingDto {
    videoUrl;
}
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], TriggerProcessingDto.prototype, "videoUrl", void 0);
let EpisodesTopController = class EpisodesTopController {
    episodesService;
    constructor(episodesService) {
        this.episodesService = episodesService;
    }
    async findRecent(limit) {
        return this.episodesService.findRecent(limit ? parseInt(limit, 10) : 10);
    }
    async triggerProcessing(id, dto) {
        if (!dto.videoUrl) {
            throw new common_1.BadRequestException('videoUrl is required');
        }
        return this.episodesService.triggerProcessing(id, dto.videoUrl);
    }
    async updateStatus(id, dto) {
        return this.episodesService.updateProcessingStatus(id, dto);
    }
    async addSubtitle(id, dto) {
        return this.episodesService.addSubtitle(id, dto);
    }
    async removeSubtitle(id, subtitleId) {
        return this.episodesService.removeSubtitle(id, subtitleId);
    }
};
exports.EpisodesTopController = EpisodesTopController;
__decorate([
    (0, common_1.Get)('recent'),
    (0, swagger_1.ApiOperation)({ summary: 'Get recently updated episodes' }),
    __param(0, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EpisodesTopController.prototype, "findRecent", null);
__decorate([
    (0, common_1.Post)(':id/process'),
    (0, common_1.UseGuards)(common_2.JwtAuthGuard, common_2.RolesGuard),
    (0, common_2.Roles)('ADMIN'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Trigger video processing for an episode (admin only)',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, TriggerProcessingDto]),
    __metadata("design:returntype", Promise)
], EpisodesTopController.prototype, "triggerProcessing", null);
__decorate([
    (0, common_1.Put)(':id/status'),
    (0, common_1.UseGuards)(common_2.ApiKeyGuard),
    (0, swagger_1.ApiOperation)({
        summary: 'Update episode processing status (internal - media processor callback)',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_episode_status_dto_1.UpdateEpisodeStatusDto]),
    __metadata("design:returntype", Promise)
], EpisodesTopController.prototype, "updateStatus", null);
__decorate([
    (0, common_1.Post)(':id/subtitles'),
    (0, common_1.UseGuards)(common_2.JwtAuthGuard, common_2.RolesGuard),
    (0, common_2.Roles)('ADMIN'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Add subtitle to episode (admin only)' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, CreateSubtitleDto]),
    __metadata("design:returntype", Promise)
], EpisodesTopController.prototype, "addSubtitle", null);
__decorate([
    (0, common_1.Delete)(':id/subtitles/:subtitleId'),
    (0, common_1.UseGuards)(common_2.JwtAuthGuard, common_2.RolesGuard),
    (0, common_2.Roles)('ADMIN'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Remove subtitle from episode (admin only)' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(1, (0, common_1.Param)('subtitleId', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], EpisodesTopController.prototype, "removeSubtitle", null);
exports.EpisodesTopController = EpisodesTopController = __decorate([
    (0, swagger_1.ApiTags)('Episodes'),
    (0, common_1.Controller)('api/v1/episodes'),
    __metadata("design:paramtypes", [episodes_service_1.EpisodesService])
], EpisodesTopController);
//# sourceMappingURL=episodes-top.controller.js.map