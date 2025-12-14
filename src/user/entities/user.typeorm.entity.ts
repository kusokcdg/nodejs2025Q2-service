import { Exclude } from 'class-transformer';
import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ValueTransformer,
  VersionColumn,
} from 'typeorm';
import { UserEntity } from './user.entity';

export const bigIntTransformer: ValueTransformer = {
  from: (value: string | number): number => {
    return typeof value === 'string' ? parseInt(value, 10) : Number(value);
  },
  to: (value: number): number => value,
};

@Entity()
export class User implements UserEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  login: string;

  @Exclude()
  @Column()
  password: string;

  @VersionColumn()
  version: number;

  @Column({
    type: 'bigint',
    default: () => 'EXTRACT(EPOCH FROM NOW())::BIGINT',
    transformer: bigIntTransformer,
  })
  createdAt: number;

  @Column({
    type: 'bigint',
    default: () => 'EXTRACT(EPOCH FROM NOW())::BIGINT',
    transformer: bigIntTransformer,
  })
  updatedAt: number;
}
