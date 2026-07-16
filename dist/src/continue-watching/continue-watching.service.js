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
exports.ContinueWatchingService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../database/prisma.service");
let ContinueWatchingService = class ContinueWatchingService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async updateProgress(userId, episodeId, progress, duration) {
        const percentage = duration > 0 ? Math.min((progress / duration) * 100, 100) : 0;
        const isCompleted = percentage >= 90;
        return this.prisma.continueWatching.upsert({
            where: {
                userId_episodeId: { userId, episodeId },
            },
            update: {
                progress,
                duration,
                percentage,
                isCompleted,
                updatedAt: new Date(),
            },
            create: {
                userId,
                episodeId,
                progress,
                duration,
                percentage,
                isCompleted,
            },
        });
    }
    async getContinueWatching(userId) {
        return this.prisma.continueWatching.findMany({
            where: {
                userId,
                isCompleted: false,
            },
            include: {
                episode: {
                    include: {
                        season: { include: { anime: true } },
                    },
                },
            },
            orderBy: { updatedAt: 'desc' },
            take: 20,
        });
    }
    async remove(userId, episodeId) {
        return this.prisma.continueWatching.delete({
            where: { userId_episodeId: { userId, episodeId } },
        });
    }
};
exports.ContinueWatchingService = ContinueWatchingService;
exports.ContinueWatchingService = ContinueWatchingService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ContinueWatchingService);
//# sourceMappingURL=continue-watching.service.js.map