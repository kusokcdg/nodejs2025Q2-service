import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { AlbumEntity } from './album.entity';

@Entity()
export class Album implements AlbumEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  year: number;

  @Column({ nullable: true })
  artistId: string | null;
}
