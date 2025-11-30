import { Module } from '@nestjs/common';
import { InMemoryFavoriteStore } from './store/in-memory.favorite.storage';
import { TrackModule } from 'src/track/track.module';
import { AlbumModule } from 'src/album/album.module';
import { ArtistModule } from 'src/artist/artist.module';
import { FavoriteService } from './favorite.service';
import { FavoriteController } from './favorite.controller';

@Module({
  controllers: [FavoriteController],
  imports: [TrackModule, AlbumModule, ArtistModule],
  providers: [
    FavoriteService,
    { provide: 'FavoriteStore', useClass: InMemoryFavoriteStore },
  ],
})
export class FavoriteModule {}
