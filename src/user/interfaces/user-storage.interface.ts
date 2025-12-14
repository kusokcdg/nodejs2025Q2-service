import { CreateUserDto } from '../dto/create-user.dto';
import { UpdatePasswordDto } from '../dto/update-user-password.dto';
import { UserEntity } from '../entities/user.entity';

export interface UserStore {
  findAll: () => Promise<UserEntity[]>;
  findOne: (id: string) => Promise<UserEntity | null>;
  create: (user: CreateUserDto) => Promise<UserEntity>;
  newPassword: (id: string, param: UpdatePasswordDto) => Promise<UserEntity>;
  remove: (id: string) => Promise<void>;
  comparePassword: (id: string, oldPassword: string) => Promise<boolean>;
}
