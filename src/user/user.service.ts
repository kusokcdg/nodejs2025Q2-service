import { Inject, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UserStore } from './interfaces/user-storage.interface';
import { UpdatePasswordDto } from './dto/update-user-password.dto';

@Injectable()
export class UserService {
  constructor(@Inject('UserStore') private storage: UserStore) {}

  create(createUserDto: CreateUserDto) {
    return this.storage.create(createUserDto);
  }

  findAll() {
    return this.storage.findAll();
  }

  findOne(id: string) {
    return this.storage.findOne(id);
  }

  updatePassword(id: string, params: UpdatePasswordDto) {
    return this.storage.newPassword(id, params);
  }

  remove(id: string) {
    return this.storage.remove(id);
  }

  comparePassword(id: string, oldPassword: string) {
    return this.storage.comparePassword(id, oldPassword);
  }
}
