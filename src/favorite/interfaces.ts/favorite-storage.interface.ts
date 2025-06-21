import { AlbumEntity } from 'src/album/entities/album.entity';
import { ArtistEntity } from 'src/artist/entities/artist.entity';
import { TrackEntity } from 'src/track/entities/track.entity';
import { FavoritesResponse } from './favoriteResponse.interface';

export interface FavoriteStore {
  findAll: () => FavoritesResponse;

  addTrack: (id: string) => TrackEntity | null;
  removeTrack: (id: string) => boolean;

  addAlbum: (id: string) => AlbumEntity | null;
  removeAlbum: (id: string) => boolean;

  addArtist: (id: string) => ArtistEntity | null;
  removeArtist: (id: string) => boolean;
}
