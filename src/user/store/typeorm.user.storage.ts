import { randomUUID } from 'node:crypto';

import { UserStore } from '../interfaces/user-storage.interface';
import { Injectable } from '@nestjs/common';
import { CreateUserDto } from '../dto/create-user.dto';
import { UserEntity } from '../entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.typeorm.entity';
import { plainToInstance } from 'class-transformer';
import { UpdatePasswordDto } from '../dto/update-user-password.dto';

@Injectable()
export class TypeOrmUserStore implements UserStore {
  constructor(@InjectRepository(User) private storage: Repository<User>) {}

  async findAll(): Promise<UserEntity[]> {
    const users = await this.storage.find();
    return plainToInstance(UserEntity, users);
  }

  async create(user: CreateUserDto): Promise<UserEntity> {
    const newUser: User = this.storage.create({
      ...user,
      id: randomUUID(),
      version: 1,
      createdAt: new Date().getTime(),
      updatedAt: new Date().getTime(),
    });
    const savedUser = this.storage.save(newUser);
    return plainToInstance(UserEntity, savedUser);
  }

  async findOne(id: string): Promise<UserEntity | null> {
    const foundUser = await this.storage.findOneBy({ id });
    return foundUser ? plainToInstance(UserEntity, foundUser) : null;
  }

  async comparePassword(id: string, oldPassword: string): Promise<boolean> {
    const foundUser = await this.storage.findOneBy({ id });
    return foundUser.password === oldPassword ? true : false;
  }

  async newPassword(id: string, param: UpdatePasswordDto): Promise<UserEntity> {
    await this.storage.update(id, {
      password: param.newPassword,
      updatedAt: new Date().getTime(),
    });
    const updatedUser = this.storage.findOneByOrFail({ id });
    return plainToInstance(UserEntity, updatedUser);
  }

  async remove(id: string): Promise<void> {
    await this.storage.delete({ id });
  }
}
