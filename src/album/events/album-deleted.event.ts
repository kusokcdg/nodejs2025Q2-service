import { PartialType } from '@nestjs/mapped-types';
import { AlbumEntity } from '../entities/album.entity';

export class AlbumDeletedEvent extends PartialType(AlbumEntity) {
  id: string;
  constructor(partial: Partial<AlbumEntity>) {
    super();
    Object.assign(this, partial);
  }
}
