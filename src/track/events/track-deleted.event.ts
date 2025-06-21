import { PartialType } from '@nestjs/mapped-types';
import { TrackEntity } from '../entities/track.entity';

export class TrackDeletedEvent extends PartialType(TrackEntity) {
  id: string;

  constructor(partial: Partial<TrackDeletedEvent>) {
    super();
    Object.assign(this, partial);
  }
}
