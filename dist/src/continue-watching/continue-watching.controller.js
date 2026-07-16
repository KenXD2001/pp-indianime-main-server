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
exports.ContinueWatchingController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const continue_watching_service_1 = require("./continue-watching.service");
const common_2 = require("../common");
const class_validator_1 = require("class-validator");
const swagger_2 = require("@nestjs/swagger");
class UpdateProgressDto {
    episodeId;
    progress;
    duration;
}
__decorate([
    (0, swagger_2.ApiProperty)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], UpdateProgressDto.prototype, "episodeId", void 0);
__decorate([
    (0, swagger_2.ApiProperty)({ example: 120 }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], UpdateProgressDto.prototype, "progress", void 0);
__decorate([
    (0, swagger_2.ApiProperty)({ example: 1440 }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], UpdateProgressDto.prototype, "duration", void 0);
let ContinueWatchingController = class ContinueWatchingController {
    continueWatchingService;
    constructor(continueWatchingService) {
        this.continueWatchingService = continueWatchingService;
    }
    async updateProgress(user, dto) {
        return this.continueWatchingService.updateProgress(user.id, dto.episodeId, dto.progress, dto.duration);
    }
    async getContinueWatching(user) {
        return this.continueWatchingService.getContinueWatching(user.id);
    }
    async remove(user, episodeId) {
        return this.continueWatchingService.remove(user.id, episodeId);
    }
};
exports.ContinueWatchingController = ContinueWatchingController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Update continue watching progress' }),
    __param(0, (0, common_2.CurrentUser)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UpdateProgressDto]),
    __metadata("design:returntype", Promise)
], ContinueWatchingController.prototype, "updateProgress", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get continue watching list' }),
    __param(0, (0, common_2.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ContinueWatchingController.prototype, "getContinueWatching", null);
__decorate([
    (0, common_1.Delete)(':episodeId'),
    (0, swagger_1.ApiOperation)({ summary: 'Remove from continue watching' }),
    __param(0, (0, common_2.CurrentUser)()),
    __param(1, (0, common_1.Param)('episodeId', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], ContinueWatchingController.prototype, "remove", null);
exports.ContinueWatchingController = ContinueWatchingController = __decorate([
    (0, swagger_1.ApiTags)('Continue Watching'),
    (0, common_1.Controller)('api/v1/continue-watching'),
    (0, common_1.UseGuards)(common_2.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __metadata("design:paramtypes", [continue_watching_service_1.ContinueWatchingService])
], ContinueWatchingController);
//# sourceMappingURL=continue-watching.controller.js.map