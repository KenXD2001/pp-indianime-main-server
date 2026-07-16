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
exports.WatchHistoryService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../database/prisma.service");
let WatchHistoryService = class WatchHistoryService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async recordWatch(userId, episodeId, progress, duration) {
        const percentage = duration > 0 ? Math.min((progress / duration) * 100, 100) : 0;
        return this.prisma.watchHistory.upsert({
            where: {
                userId_episodeId: { userId, episodeId },
            },
            update: {
                progress,
                duration,
                percentage,
                watchedAt: new Date(),
            },
            create: {
                userId,
                episodeId,
                progress,
                duration,
                percentage,
            },
        });
    }
    async getHistory(userId, page = 1, limit = 10) {
        const skip = (page - 1) * limit;
        const [history, total] = await Promise.all([
            this.prisma.watchHistory.findMany({
                where: { userId },
                skip,
                take: limit,
                include: {
                    episode: {
                        include: {
                            season: { include: { anime: true } },
                        },
                    },
                },
                orderBy: { watchedAt: 'desc' },
            }),
            this.prisma.watchHistory.count({ where: { userId } }),
        ]);
        return {
            history,
            pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
        };
    }
    async removeFromHistory(userId, episodeId) {
        return this.prisma.watchHistory.delete({
            where: { userId_episodeId: { userId, episodeId } },
        });
    }
    async clearHistory(userId) {
        return this.prisma.watchHistory.deleteMany({ where: { userId } });
    }
};
exports.WatchHistoryService = WatchHistoryService;
exports.WatchHistoryService = WatchHistoryService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], WatchHistoryService);
//# sourceMappingURL=watch-history.service.js.map