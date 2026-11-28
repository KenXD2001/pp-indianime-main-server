"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseEnumParam = parseEnumParam;
const common_1 = require("@nestjs/common");
function parseEnumParam(value, enumObject, paramName) {
    if (value === undefined) {
        return undefined;
    }
    const values = Object.values(enumObject);
    if (values.includes(value)) {
        return value;
    }
    throw new common_1.BadRequestException(`Invalid ${paramName}: "${value}". Expected one of: ${values.join(', ')}`);
}
//# sourceMappingURL=enum.utils.js.map