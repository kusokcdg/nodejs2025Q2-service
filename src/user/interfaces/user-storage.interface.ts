import { CreateUserDto } from '../dto/create-user.dto';
import { UpdatePasswordDto } from '../dto/update-user-password.dto';
import { UserEntity } from '../entities/user.entity';

export interface UserStore {
  findAll: () => UserEntity[];
  findOne: (id: string) => UserEntity;
  create: (user: CreateUserDto) => UserEntity;
  newPassword: (id: string, param: UpdatePasswordDto) => UserEntity;
  remove: (id: string) => void;
  comparePassword: (id: string, oldPassword: string) => boolean;
}
