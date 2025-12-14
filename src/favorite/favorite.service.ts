import { Inject, Injectable } from '@nestjs/common';
import { FavoriteStore } from './interfaces.ts/favorite-storage.interface';

@Injectable()
export class FavoriteService {
  constructor(@Inject('FavoriteStore') private storage: FavoriteStore) {}

  findAll() {
    return this.storage.findAll();
  }

  addTrack(id: string) {
    return this.storage.addTrack(id);
  }

  removeTrack(id: string) {
    return this.storage.removeTrack(id);
  }

  addAlbum(id: string) {
    return this.storage.addAlbum(id);
  }

  removeAlbum(id: string) {
    return this.storage.removeAlbum(id);
  }

  addArtist(id: string) {
    return this.storage.addArtist(id);
  }

  removeArtist(id: string) {
    return this.storage.removeArtist(id);
  }
}
