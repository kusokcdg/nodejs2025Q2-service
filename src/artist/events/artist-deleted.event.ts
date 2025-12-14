import { PartialType } from '@nestjs/mapped-types';
import { ArtistEntity } from '../entities/artist.entity';

export class ArtistDeletedEvent extends PartialType(ArtistEntity) {
  id: string;

  constructor(partial: Partial<ArtistDeletedEvent>) {
    super();
    Object.assign(this, partial);
  }
}
