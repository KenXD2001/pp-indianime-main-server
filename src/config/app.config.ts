export default () => ({
  host: process.env.HOST as string,
  port: parseInt(process.env.PORT as string, 10),
  nodeEnv: process.env.NODE_ENV as string,
  database: {
    url: process.env.DATABASE_URL as string,
  },
  redis: {
    host: process.env.REDIS_HOST as string,
    port: parseInt(process.env.REDIS_PORT as string, 10),
    password: process.env.REDIS_PASSWORD || undefined,
  },
  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET as string,
    refreshSecret: process.env.JWT_REFRESH_SECRET as string,
    accessExpiration: process.env.JWT_ACCESS_EXPIRATION as string,
    refreshExpiration: process.env.JWT_REFRESH_EXPIRATION as string,
  },
  storage: {
    endpoint: process.env.STORAGE_ENDPOINT as string,
    accessKey: process.env.STORAGE_ACCESS_KEY as string,
    secretKey: process.env.STORAGE_SECRET_KEY as string,
    bucket: process.env.STORAGE_BUCKET as string,
    region: process.env.STORAGE_REGION as string,
  },
  cors: {
    origins: (process.env.CORS_ORIGINS as string).split(','),
  },
  mediaProcessor: {
    url: process.env.MEDIA_PROCESSOR_URL as string,
  },
  streamingServer: {
    url: process.env.STREAMING_SERVER_URL as string,
  },
});
