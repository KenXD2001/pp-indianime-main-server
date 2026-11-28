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
exports.AnimeController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const anime_service_1 = require("./anime.service");
const create_anime_dto_1 = require("./dto/create-anime.dto");
const update_anime_dto_1 = require("./dto/update-anime.dto");
const set_relations_dto_1 = require("./dto/set-relations.dto");
const common_2 = require("../common");
let AnimeController = class AnimeController {
    animeService;
    constructor(animeService) {
        this.animeService = animeService;
    }
    async create(createAnimeDto) {
        return this.animeService.create(createAnimeDto);
    }
    async findAll(page, limit, search, genreId, tagId, format, source, countryOfOrigin, seasonYear, seasonPeriod, status, studioId, sort, isPublished) {
        return this.animeService.findAll(page ? parseInt(page, 10) : 1, limit ? parseInt(limit, 10) : 10, search, genreId, format, source, countryOfOrigin, seasonYear, tagId, seasonPeriod, status, studioId, sort, isPublished);
    }
    async findFeatured() {
        return this.animeService.findFeatured();
    }
    async findTrending(limit) {
        return this.animeService.findTrending(limit ? parseInt(limit, 10) : 10);
    }
    async findUpcoming(limit) {
        return this.animeService.findUpcoming(limit ? parseInt(limit, 10) : 6);
    }
    async findCurrentSeason(limit) {
        return this.animeService.findCurrentSeason(limit ? parseInt(limit, 10) : 32);
    }
    async findOne(id) {
        return this.animeService.findOne(id);
    }
    async getRelations(id) {
        return this.animeService.getRelations(id);
    }
    async setRelations(id, setRelationsDto) {
        return this.animeService.setRelations(id, setRelationsDto);
    }
    async update(id, updateAnimeDto) {
        return this.animeService.update(id, updateAnimeDto);
    }
    async remove(id) {
        return this.animeService.remove(id);
    }
    async togglePublish(id) {
        return this.animeService.togglePublish(id);
    }
};
exports.AnimeController = AnimeController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(common_2.JwtAuthGuard, common_2.RolesGuard),
    (0, common_2.Roles)('ADMIN'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new anime (admin only)' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Anime created successfully' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_anime_dto_1.CreateAnimeDto]),
    __metadata("design:returntype", Promise)
], AnimeController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get all anime with filtering and pagination' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Anime list returned' }),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __param(2, (0, common_1.Query)('search')),
    __param(3, (0, common_1.Query)('genreId')),
    __param(4, (0, common_1.Query)('tagId')),
    __param(5, (0, common_1.Query)('format')),
    __param(6, (0, common_1.Query)('source')),
    __param(7, (0, common_1.Query)('countryOfOrigin')),
    __param(8, (0, common_1.Query)('seasonYear')),
    __param(9, (0, common_1.Query)('seasonPeriod')),
    __param(10, (0, common_1.Query)('status')),
    __param(11, (0, common_1.Query)('studioId')),
    __param(12, (0, common_1.Query)('sort')),
    __param(13, (0, common_1.Query)('isPublished')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, String, String, String, String, String, String, String, String, String, String]),
    __metadata("design:returntype", Promise)
], AnimeController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('featured'),
    (0, swagger_1.ApiOperation)({ summary: 'Get featured anime for hero carousel' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Featured anime returned' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AnimeController.prototype, "findFeatured", null);
__decorate([
    (0, common_1.Get)('trending'),
    (0, swagger_1.ApiOperation)({ summary: 'Get trending anime' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Trending anime returned' }),
    __param(0, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AnimeController.prototype, "findTrending", null);
__decorate([
    (0, common_1.Get)('upcoming'),
    (0, swagger_1.ApiOperation)({ summary: 'Get upcoming anime' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Upcoming anime returned' }),
    __param(0, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AnimeController.prototype, "findUpcoming", null);
__decorate([
    (0, common_1.Get)('current-season'),
    (0, swagger_1.ApiOperation)({ summary: 'Get current season anime' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Current season anime returned' }),
    __param(0, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AnimeController.prototype, "findCurrentSeason", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get anime by ID' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Anime returned' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Anime not found' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AnimeController.prototype, "findOne", null);
__decorate([
    (0, common_1.Get)(':id/relations'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get chronological franchise relations for an anime',
    }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Relations returned' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AnimeController.prototype, "getRelations", null);
__decorate([
    (0, common_1.Put)(':id/relations'),
    (0, common_1.UseGuards)(common_2.JwtAuthGuard, common_2.RolesGuard),
    (0, common_2.Roles)('ADMIN'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Replace the relation set for an anime (admin only)',
    }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Relations updated' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, set_relations_dto_1.SetRelationsDto]),
    __metadata("design:returntype", Promise)
], AnimeController.prototype, "setRelations", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, common_1.UseGuards)(common_2.JwtAuthGuard, common_2.RolesGuard),
    (0, common_2.Roles)('ADMIN'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Update anime (admin only)' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Anime updated successfully' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_anime_dto_1.UpdateAnimeDto]),
    __metadata("design:returntype", Promise)
], AnimeController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(common_2.JwtAuthGuard, common_2.RolesGuard),
    (0, common_2.Roles)('ADMIN'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Delete anime (admin only)' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Anime deleted successfully' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AnimeController.prototype, "remove", null);
__decorate([
    (0, common_1.Put)(':id/publish'),
    (0, common_1.UseGuards)(common_2.JwtAuthGuard, common_2.RolesGuard),
    (0, common_2.Roles)('ADMIN'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Toggle publish status (admin only)' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Publish status toggled' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AnimeController.prototype, "togglePublish", null);
exports.AnimeController = AnimeController = __decorate([
    (0, swagger_1.ApiTags)('Anime'),
    (0, common_1.Controller)('api/v1/anime'),
    __metadata("design:paramtypes", [anime_service_1.AnimeService])
], AnimeController);
//# sourceMappingURL=anime.controller.js.map