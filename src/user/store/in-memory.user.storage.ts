import { randomUUID } from 'node:crypto';

// import { UserStore } from '../interfaces/user-storage.interface';
import { Injectable } from '@nestjs/common';
import { CreateUserDto } from '../dto/create-user.dto';
import { UserEntity } from '../entities/user.entity';
import { UpdatePasswordDto } from '../dto/update-user-password.dto';

@Injectable()
// export class InMemoryUserStore implements UserStore {
export class InMemoryUserStore {
  private users: UserEntity[] = [];

  findAll(): UserEntity[] {
    return this.users;
  }

  findOne(id: string): UserEntity {
    const foundUser = this.users.find((user) => user.id === id);
    return foundUser;
  }

  create(user: CreateUserDto) {
    const newUser: UserEntity = new UserEntity({
      ...user,
      id: randomUUID(),
      version: 1,
      createdAt: new Date().getTime(),
      updatedAt: new Date().getTime(),
    });
    this.users.push(newUser);
    return newUser;
  }

  newPassword(id: string, param: UpdatePasswordDto) {
    let foundUser: UserEntity;
    this.users = this.users.map((user) => {
      if (user.id !== id) return user;
      user.password = param.newPassword;
      user.version++;
      user.updatedAt = new Date().getTime();
      foundUser = new UserEntity(user);
      return user;
    });
    return foundUser;
  }

  remove(id: string): void {
    this.users = this.users.filter((user) => user.id !== id);
  }

  comparePassword(id: string, oldPassword: string): boolean {
    let isFound: boolean = false;
    this.users.map((user) => {
      if (user.id === id) {
        isFound = user.password === oldPassword ? true : false;
        return isFound;
      }
    });
    return isFound;
  }
}
