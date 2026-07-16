"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateSeasonDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const create_season_dto_1 = require("./create-season.dto");
class UpdateSeasonDto extends (0, swagger_1.PartialType)(create_season_dto_1.CreateSeasonDto) {
}
exports.UpdateSeasonDto = UpdateSeasonDto;
//# sourceMappingURL=update-season.dto.js.map