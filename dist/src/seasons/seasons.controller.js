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
exports.SeasonsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const seasons_service_1 = require("./seasons.service");
const create_season_dto_1 = require("./dto/create-season.dto");
const update_season_dto_1 = require("./dto/update-season.dto");
const common_2 = require("../common");
let SeasonsController = class SeasonsController {
    seasonsService;
    constructor(seasonsService) {
        this.seasonsService = seasonsService;
    }
    async create(animeId, createSeasonDto) {
        return this.seasonsService.create(animeId, createSeasonDto);
    }
    async findAll(animeId) {
        return this.seasonsService.findAllByAnime(animeId);
    }
    async findOne(id) {
        return this.seasonsService.findOne(id);
    }
    async update(id, updateSeasonDto) {
        return this.seasonsService.update(id, updateSeasonDto);
    }
    async remove(id) {
        return this.seasonsService.remove(id);
    }
};
exports.SeasonsController = SeasonsController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(common_2.JwtAuthGuard, common_2.RolesGuard),
    (0, common_2.Roles)('admin'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create season (admin only)' }),
    __param(0, (0, common_1.Param)('animeId', common_1.ParseUUIDPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_season_dto_1.CreateSeasonDto]),
    __metadata("design:returntype", Promise)
], SeasonsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get all seasons for an anime' }),
    __param(0, (0, common_1.Param)('animeId', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SeasonsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get season by ID' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SeasonsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, common_1.UseGuards)(common_2.JwtAuthGuard, common_2.RolesGuard),
    (0, common_2.Roles)('admin'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Update season (admin only)' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_season_dto_1.UpdateSeasonDto]),
    __metadata("design:returntype", Promise)
], SeasonsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(common_2.JwtAuthGuard, common_2.RolesGuard),
    (0, common_2.Roles)('admin'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Delete season (admin only)' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SeasonsController.prototype, "remove", null);
exports.SeasonsController = SeasonsController = __decorate([
    (0, swagger_1.ApiTags)('Seasons'),
    (0, common_1.Controller)('api/v1/anime/:animeId/seasons'),
    __metadata("design:paramtypes", [seasons_service_1.SeasonsService])
], SeasonsController);
//# sourceMappingURL=seasons.controller.js.map