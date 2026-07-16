import { Module } from '@nestjs/common';
import { AppConfigModule } from './config/config.module';
import { DatabaseModule } from './database/database.module';
import { RedisModule } from './redis/redis.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { AnimeModule } from './anime/anime.module';
import { GenresModule } from './genres/genres.module';
import { StudiosModule } from './studios/studios.module';
import { SeasonsModule } from './seasons/seasons.module';
import { EpisodesModule } from './episodes/episodes.module';
import { WatchHistoryModule } from './watch-history/watch-history.module';
import { ContinueWatchingModule } from './continue-watching/continue-watching.module';
import { UploadsModule } from './uploads/uploads.module';
import { StreamingModule } from './streaming/streaming.module';

@Module({
  imports: [
    AppConfigModule,
    DatabaseModule,
    RedisModule,
    AuthModule,
    UsersModule,
    AnimeModule,
    GenresModule,
    StudiosModule,
    SeasonsModule,
    EpisodesModule,
    WatchHistoryModule,
    ContinueWatchingModule,
    UploadsModule,
    StreamingModule,
  ],
})
export class AppModule {}
