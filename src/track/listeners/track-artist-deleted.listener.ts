import { Inject, Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { ArtistDeletedEvent } from 'src/artist/events/artist-deleted.event';
import { TrackStore } from '../interfaces/track-storage.interface';
import { ARTIST_DELETE } from 'src/artist/events/name.event';

@Injectable()
export class TrackArtistDeletedListener {
  constructor(@Inject('TrackStore') private storage: TrackStore) {}

  @OnEvent(ARTIST_DELETE)
  handleArtistDeleted(artist: ArtistDeletedEvent) {
    this.storage.removeArtist(artist.id);
  }
}
