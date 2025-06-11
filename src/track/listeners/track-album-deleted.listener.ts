import { Inject, Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { TrackStore } from '../interfaces/track-storage.interface';
import { AlbumDeletedEvent } from 'src/album/events/album-deleted.event';

@Injectable()
export class TrackAlbumDeletedListener {
  constructor(@Inject('TrackStore') private storage: TrackStore) {}

  @OnEvent('album.deleted')
  handleArtistDeleted(album: AlbumDeletedEvent) {
    this.storage.removeAlbum(album.id);
  }
}
