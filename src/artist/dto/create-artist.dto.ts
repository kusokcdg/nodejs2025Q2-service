import { IsBoolean, IsNotEmpty, IsString } from 'class-validator';
import { ArtistEntity } from '../entities/artist.entity';

export class CreateArtistDto extends ArtistEntity {
  @IsString()
  @IsNotEmpty({ message: 'Name is required' })
  name: string;

  @IsBoolean()
  grammy: boolean;
}
