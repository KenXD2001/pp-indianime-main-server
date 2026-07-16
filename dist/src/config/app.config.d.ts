declare const _default: () => {
    host: string;
    port: number;
    nodeEnv: string;
    database: {
        url: string;
    };
    redis: {
        host: string;
        port: number;
        password: string | undefined;
    };
    jwt: {
        accessSecret: string;
        refreshSecret: string;
        accessExpiration: string;
        refreshExpiration: string;
    };
    storage: {
        endpoint: string;
        accessKey: string;
        secretKey: string;
        bucket: string;
        region: string;
    };
    cors: {
        origins: string[];
    };
    mediaProcessor: {
        url: string;
    };
    streamingServer: {
        url: string;
    };
};
export default _default;
