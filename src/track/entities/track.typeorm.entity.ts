import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { TrackEntity } from './track.entity';

@Entity()
export class Track implements TrackEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  duration: number;

  @Column({ nullable: true })
  artistId: string | null;

  @Column({ nullable: true })
  albumId: string | null;
}
