import { Inject, Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { AlbumDeletedEvent } from 'src/album/events/album-deleted.event';
import { AlbumStore } from '../interfaces/album-storage.interface';
import { ARTIST_DELETE } from 'src/artist/events/name.event';

@Injectable()
export class AlbumArtistDeletedListener {
  constructor(@Inject('AlbumStore') private storage: AlbumStore) {}

  @OnEvent(ARTIST_DELETE)
  handleArtistDeleted(album: AlbumDeletedEvent) {
    this.storage.removeArtist(album.id);
  }
}
