import { Module } from '@nestjs/common';
import { AlbumService } from './album.service';
import { AlbumController } from './album.controller';
import { InMemoryAlbumStore } from './store/in-memory.album.storage';
import { AlbumArtistDeletedListener } from './listeners/album-artist-deleted.listener';

@Module({
  controllers: [AlbumController],
  providers: [
    AlbumService,
    {
      provide: 'AlbumStore',
      useClass: InMemoryAlbumStore,
    },
    AlbumArtistDeletedListener,
  ],
  exports: ['AlbumStore'],
})
export class AlbumModule {}
