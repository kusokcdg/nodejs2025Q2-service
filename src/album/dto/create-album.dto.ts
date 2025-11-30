import { IsNotEmpty, IsNumber, IsString, ValidateIf } from 'class-validator';
import { AlbumEntity } from '../entities/album.entity';

export class CreateAlbumDto extends AlbumEntity {
  @IsString()
  @IsNotEmpty({ message: 'Name is required' })
  name: string;

  @IsNumber()
  year: number;

  @ValidateIf((o) => o.artistId !== null)
  @IsString()
  artistId: string | null;
}
