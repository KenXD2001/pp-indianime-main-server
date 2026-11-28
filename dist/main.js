"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const swagger_1 = require("@nestjs/swagger");
const app_module_1 = require("./app.module");
const global_exception_filter_1 = require("./common/filters/global-exception.filter");
const transform_interceptor_1 = require("./common/interceptors/transform.interceptor");
async function bootstrap() {
    const logger = new common_1.Logger('Bootstrap');
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const configService = app.get(config_1.ConfigService);
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    }));
    app.useGlobalFilters(new global_exception_filter_1.GlobalExceptionFilter());
    app.useGlobalInterceptors(new transform_interceptor_1.TransformInterceptor());
    const corsOrigins = configService.get('cors.origins');
    app.enableCors({
        origin: corsOrigins,
        credentials: true,
    });
    const config = new swagger_1.DocumentBuilder()
        .setTitle('PP Indianime API')
        .setDescription('The PP Indianime API documentation')
        .setVersion('1.0')
        .addBearerAuth()
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('api/docs', app, document);
    const host = configService.get('host');
    const port = configService.get('port');
    await app.listen(port, host);
    logger.log(`Application is running on: http://${host}:${port}`);
    logger.log(`Swagger documentation: http://${host}:${port}/api/docs`);
}
void bootstrap();
//# sourceMappingURL=main.js.map