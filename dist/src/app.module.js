"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_module_1 = require("./config/config.module");
const database_module_1 = require("./database/database.module");
const redis_module_1 = require("./redis/redis.module");
const auth_module_1 = require("./auth/auth.module");
const users_module_1 = require("./users/users.module");
const anime_module_1 = require("./anime/anime.module");
const genres_module_1 = require("./genres/genres.module");
const studios_module_1 = require("./studios/studios.module");
const tags_module_1 = require("./tags/tags.module");
const seasons_module_1 = require("./seasons/seasons.module");
const episodes_module_1 = require("./episodes/episodes.module");
const watch_history_module_1 = require("./watch-history/watch-history.module");
const continue_watching_module_1 = require("./continue-watching/continue-watching.module");
const uploads_module_1 = require("./uploads/uploads.module");
const streaming_module_1 = require("./streaming/streaming.module");
const search_module_1 = require("./search/search.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_module_1.AppConfigModule,
            database_module_1.DatabaseModule,
            redis_module_1.RedisModule,
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            anime_module_1.AnimeModule,
            genres_module_1.GenresModule,
            studios_module_1.StudiosModule,
            tags_module_1.TagsModule,
            seasons_module_1.SeasonsModule,
            episodes_module_1.EpisodesModule,
            watch_history_module_1.WatchHistoryModule,
            continue_watching_module_1.ContinueWatchingModule,
            uploads_module_1.UploadsModule,
            streaming_module_1.StreamingModule,
            search_module_1.SearchModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map