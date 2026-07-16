"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateStudioDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const create_studio_dto_1 = require("./create-studio.dto");
class UpdateStudioDto extends (0, swagger_1.PartialType)(create_studio_dto_1.CreateStudioDto) {
}
exports.UpdateStudioDto = UpdateStudioDto;
//# sourceMappingURL=update-studio.dto.js.map