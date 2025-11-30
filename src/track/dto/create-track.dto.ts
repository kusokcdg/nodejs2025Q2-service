import { IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { TrackEntity } from '../entities/track.entity';

export class CreateTrackDto extends TrackEntity {
  @IsString()
  @IsNotEmpty({ message: 'login is required' })
  name: string;

  artistId: string | null;
  albumId: string | null;

  @IsNumber()
  @IsNotEmpty({ message: 'duration is required' })
  duration: number;
}
