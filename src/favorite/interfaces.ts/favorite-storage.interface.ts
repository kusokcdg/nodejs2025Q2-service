import { AlbumEntity } from 'src/album/entities/album.entity';
import { ArtistEntity } from 'src/artist/entities/artist.entity';
import { TrackEntity } from 'src/track/entities/track.entity';
import { FavoritesResponse } from './favoriteResponse.interface';

export interface FavoriteStore {
  findAll: () => Promise<FavoritesResponse>;

  addTrack: (id: string) => Promise<TrackEntity | null>;
  removeTrack: (id: string) => Promise<boolean>;

  addAlbum: (id: string) => Promise<AlbumEntity | null>;
  removeAlbum: (id: string) => Promise<boolean>;

  addArtist: (id: string) => Promise<ArtistEntity | null>;
  removeArtist: (id: string) => Promise<boolean>;
}
