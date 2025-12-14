import { Module } from '@nestjs/common';
import { EventEmitterModule } from '@nestjs/event-emitter';

import { UserModule } from './user/user.module';
import { TrackModule } from './track/track.module';
import { ArtistModule } from './artist/artist.module';
import { AlbumModule } from './album/album.module';
import { FavoriteModule } from './favorite/favorite.module';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user/entities/user.typeorm.entity';
import { Artist } from './artist/entities/artist.typeorm.entity';
import { Album } from './album/entities/album.typeorm.entity';
import { Track } from './track/entities/track.typeorm.entity';
import { Favorite } from './favorite/entities/favorite.typeorm.entity';
import * as dotenv from 'dotenv';
import { CustomLoggerModule } from './logger/logger.module';
dotenv.config();

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host:
        process.env.IN_DOCKER === 'true' ? process.env.DB_HOST : 'localhost',
      port: parseInt(process.env.DB_PORT),
      username: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      entities: [User, Artist, Album, Track, Favorite],
      synchronize: true,
      retryAttempts: 3,
    }),
    ConfigModule.forRoot({ isGlobal: true }),
    EventEmitterModule.forRoot(),
    UserModule,
    TrackModule,
    ArtistModule,
    AlbumModule,
    FavoriteModule,
    CustomLoggerModule,
  ],
})
export class AppModule {}
