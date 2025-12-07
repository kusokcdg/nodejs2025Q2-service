import { Module } from '@nestjs/common';
import { AlbumService } from './album.service';
import { AlbumController } from './album.controller';
// import { AlbumArtistDeletedListener } from './listeners/album-artist-deleted.listener';
import { TypeOrmAlbumStore } from './store/typeorm.album.storage';
import { Album } from './entities/album.typeorm.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([Album])],
  controllers: [AlbumController],
  providers: [
    AlbumService,
    {
      provide: 'AlbumStore',
      useClass: TypeOrmAlbumStore,
    },
    // AlbumArtistDeletedListener,
  ],
  exports: ['AlbumStore'],
})
export class AlbumModule {}
