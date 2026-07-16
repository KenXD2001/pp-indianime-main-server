"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateAnimeDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const create_anime_dto_1 = require("./create-anime.dto");
class UpdateAnimeDto extends (0, swagger_1.PartialType)(create_anime_dto_1.CreateAnimeDto) {
}
exports.UpdateAnimeDto = UpdateAnimeDto;
//# sourceMappingURL=update-anime.dto.js.map