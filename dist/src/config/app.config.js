"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = () => ({
    host: process.env.HOST,
    port: parseInt(process.env.PORT, 10),
    nodeEnv: process.env.NODE_ENV,
    database: {
        url: process.env.DATABASE_URL,
    },
    redis: {
        host: process.env.REDIS_HOST,
        port: parseInt(process.env.REDIS_PORT, 10),
        password: process.env.REDIS_PASSWORD || undefined,
    },
    jwt: {
        accessSecret: process.env.JWT_ACCESS_SECRET,
        refreshSecret: process.env.JWT_REFRESH_SECRET,
        accessExpiration: process.env.JWT_ACCESS_EXPIRATION,
        refreshExpiration: process.env.JWT_REFRESH_EXPIRATION,
    },
    storage: {
        endpoint: process.env.STORAGE_ENDPOINT,
        accessKey: process.env.STORAGE_ACCESS_KEY,
        secretKey: process.env.STORAGE_SECRET_KEY,
        bucket: process.env.STORAGE_BUCKET,
        region: process.env.STORAGE_REGION,
    },
    cors: {
        origins: process.env.CORS_ORIGINS.split(','),
    },
    mediaProcessor: {
        url: process.env.MEDIA_PROCESSOR_URL,
    },
    streamingServer: {
        url: process.env.STREAMING_SERVER_URL,
    },
});
//# sourceMappingURL=app.config.js.map