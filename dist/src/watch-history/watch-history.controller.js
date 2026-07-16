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
exports.WatchHistoryController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const watch_history_service_1 = require("./watch-history.service");
const record_watch_dto_1 = require("./dto/record-watch.dto");
const common_2 = require("../common");
let WatchHistoryController = class WatchHistoryController {
    watchHistoryService;
    constructor(watchHistoryService) {
        this.watchHistoryService = watchHistoryService;
    }
    async recordWatch(user, recordWatchDto) {
        return this.watchHistoryService.recordWatch(user.id, recordWatchDto.episodeId, recordWatchDto.progress, recordWatchDto.duration);
    }
    async getHistory(user, page, limit) {
        return this.watchHistoryService.getHistory(user.id, page ? parseInt(page, 10) : 1, limit ? parseInt(limit, 10) : 10);
    }
    async removeFromHistory(user, episodeId) {
        return this.watchHistoryService.removeFromHistory(user.id, episodeId);
    }
    async clearHistory(user) {
        return this.watchHistoryService.clearHistory(user.id);
    }
};
exports.WatchHistoryController = WatchHistoryController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Record watch progress' }),
    __param(0, (0, common_2.CurrentUser)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, record_watch_dto_1.RecordWatchDto]),
    __metadata("design:returntype", Promise)
], WatchHistoryController.prototype, "recordWatch", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get watch history' }),
    __param(0, (0, common_2.CurrentUser)()),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", Promise)
], WatchHistoryController.prototype, "getHistory", null);
__decorate([
    (0, common_1.Delete)(':episodeId'),
    (0, swagger_1.ApiOperation)({ summary: 'Remove episode from history' }),
    __param(0, (0, common_2.CurrentUser)()),
    __param(1, (0, common_1.Param)('episodeId', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], WatchHistoryController.prototype, "removeFromHistory", null);
__decorate([
    (0, common_1.Delete)(),
    (0, swagger_1.ApiOperation)({ summary: 'Clear all watch history' }),
    __param(0, (0, common_2.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], WatchHistoryController.prototype, "clearHistory", null);
exports.WatchHistoryController = WatchHistoryController = __decorate([
    (0, swagger_1.ApiTags)('Watch History'),
    (0, common_1.Controller)('api/v1/watch-history'),
    (0, common_1.UseGuards)(common_2.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __metadata("design:paramtypes", [watch_history_service_1.WatchHistoryService])
], WatchHistoryController);
//# sourceMappingURL=watch-history.controller.js.map