// import { Inject, Injectable } from '@nestjs/common';
// import { FavoriteStore } from '../interfaces.ts/favorite-storage.interface';
// import { AlbumEntity } from 'src/album/entities/album.entity';
// import { ArtistEntity } from 'src/artist/entities/artist.entity';
// import { TrackEntity } from 'src/track/entities/track.entity';
// import { FavoritesResponse } from '../interfaces.ts/favoriteResponse.interface';
// import { FavoriteEntity } from '../entities/favorite.entity';
// import { AlbumStore } from 'src/album/interfaces/album-storage.interface';
// import { TrackStore } from 'src/track/interfaces/track-storage.interface';
// import { ArtistStore } from 'src/artist/interfaces/artist-storage.interface';

// // @Injectable()
// export class InMemoryFavoriteStore implements FavoriteStore {
//   constructor(
//     @Inject('AlbumStore') private albums: AlbumStore,
//     @Inject('ArtistStore') private artists: ArtistStore,
//     @Inject('TrackStore') private tracks: TrackStore,
//   ) {}

//   private favorites: FavoriteEntity = {
//     albums: [],
//     artists: [],
//     tracks: [],
//   } as FavoriteEntity;

//   findAll(): FavoritesResponse {
//     const foundedAlbums = this.favorites.albums
//       .map((id) => this.albums.findOne(id))
//       .filter((foundedAlbum) => foundedAlbum !== undefined);

//     const foundedTracks = this.favorites.tracks
//       .map((id) => this.tracks.findOne(id))
//       .filter((foundedTrack) => foundedTrack !== undefined);

//     const foundedArtists = this.favorites.artists
//       .map((id) => this.artists.findOne(id))
//       .filter((foundedArtist) => foundedArtist !== undefined);

//     const foundedEntites = {
//       artists: foundedArtists,
//       albums: foundedAlbums,
//       tracks: foundedTracks,
//     };
//     return foundedEntites;
//   }

//   addTrack(id: string): TrackEntity {
//     const foundedTrack = this.tracks.findOne(id);
//     if (!foundedTrack) return null;
//     this.favorites.tracks.push(id);
//     return foundedTrack;
//   }

//   removeTrack(id: string): boolean {
//     const indexFounded = this.favorites.tracks.findIndex(
//       (trackId) => trackId === id,
//     );
//     if (indexFounded === -1) return false;
//     this.favorites.tracks = this.favorites.tracks.filter(
//       (trackId) => trackId !== id,
//     );
//     return true;
//   }

//   addAlbum(id: string): AlbumEntity {
//     const foundedAlbum = this.albums.findOne(id);
//     if (!foundedAlbum) return null;
//     this.favorites.albums.push(id);
//     return foundedAlbum;
//   }

//   removeAlbum(id: string): boolean {
//     const indexFounded = this.favorites.albums.findIndex(
//       (albumId) => albumId === id,
//     );
//     if (indexFounded === -1) return false;
//     this.favorites.albums = this.favorites.albums.filter(
//       (trackId) => trackId !== id,
//     );
//     return true;
//   }

//   addArtist(id: string): ArtistEntity | null {
//     const foundedArtist = this.artists.findOne(id);
//     if (!foundedArtist) return null;
//     this.favorites.artists.push(id);
//     return foundedArtist;
//   }

//   removeArtist(id: string): boolean {
//     const indexFounded = this.favorites.artists.findIndex(
//       (artistId) => artistId === id,
//     );
//     if (indexFounded === -1) return false;
//     this.favorites.artists = this.favorites.artists.filter(
//       (artistId) => artistId !== id,
//     );
//     return true;
//   }
// }
