import { Inject, Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { FavoriteStore } from '../interfaces.ts/favorite-storage.interface';
import { TrackDeletedEvent } from 'src/track/events/track-deleted.event';
import { TRACK_DELETE } from 'src/track/events/name.event';

@Injectable()
export class FavoriteTrackDeletedListener {
  constructor(@Inject('FavoriteStore') private storage: FavoriteStore) {}

  @OnEvent(TRACK_DELETE)
  handleTrackDeleted(track: TrackDeletedEvent) {
    this.storage.removeTrack(track.id);
  }
}
