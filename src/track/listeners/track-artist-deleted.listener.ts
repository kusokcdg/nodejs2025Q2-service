import { Inject, Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { ArtistDeletedEvent } from 'src/artist/events/artist-deleted.event';
import { TrackStore } from '../interfaces/track-storage.interface';

@Injectable()
export class TrackArtistDeletedListener {
  constructor(@Inject('TrackStore') private storage: TrackStore) {}

  @OnEvent('artist.deleted')
  handleArtistDeleted(artist: ArtistDeletedEvent) {
    this.storage.removeArtist(artist.id);
  }
}
