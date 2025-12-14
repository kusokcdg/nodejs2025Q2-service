import { Module } from '@nestjs/common';
import { FavoriteService } from './favorite.service';
import { FavoriteController } from './favorite.controller';
import { TypeOrmFavoriteStore } from './store/typeorm.favorite.storage';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Favorite } from './entities/favorite.typeorm.entity';
import { Artist } from 'src/artist/entities/artist.typeorm.entity';
import { Album } from 'src/album/entities/album.typeorm.entity';
import { Track } from 'src/track/entities/track.typeorm.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Favorite, Artist, Album, Track])],
  controllers: [FavoriteController],
  providers: [
    FavoriteService,
    { provide: 'FavoriteStore', useClass: TypeOrmFavoriteStore },
  ],
})
export class FavoriteModule {}
