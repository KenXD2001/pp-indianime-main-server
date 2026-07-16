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
exports.StreamingController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const streaming_service_1 = require("./streaming.service");
const generate_playback_token_dto_1 = require("./dto/generate-playback-token.dto");
const common_2 = require("../common");
let StreamingController = class StreamingController {
    streamingService;
    constructor(streamingService) {
        this.streamingService = streamingService;
    }
    async generatePlaybackToken(user, dto) {
        return this.streamingService.generatePlaybackToken(user.id, dto.episodeId);
    }
    async getEpisodePlayback(user, id) {
        return this.streamingService.getEpisodeForPlayback(id);
    }
};
exports.StreamingController = StreamingController;
__decorate([
    (0, common_1.Post)('playback-token'),
    (0, common_1.UseGuards)(common_2.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Generate playback token for an episode' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Playback token generated' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Episode not found or not ready' }),
    __param(0, (0, common_2.CurrentUser)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, generate_playback_token_dto_1.GeneratePlaybackTokenDto]),
    __metadata("design:returntype", Promise)
], StreamingController.prototype, "generatePlaybackToken", null);
__decorate([
    (0, common_1.Get)('episode/:id'),
    (0, common_1.UseGuards)(common_2.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get episode playback info' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Episode info returned' }),
    __param(0, (0, common_2.CurrentUser)()),
    __param(1, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], StreamingController.prototype, "getEpisodePlayback", null);
exports.StreamingController = StreamingController = __decorate([
    (0, swagger_1.ApiTags)('Streaming'),
    (0, common_1.Controller)('api/v1/stream'),
    __metadata("design:paramtypes", [streaming_service_1.StreamingService])
], StreamingController);
//# sourceMappingURL=streaming.controller.js.map