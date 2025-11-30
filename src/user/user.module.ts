import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { InMemoryUserStore } from './store/in-memory.user.storage';

@Module({
  controllers: [UserController],
  providers: [
    UserService,
    {
      provide: 'UserStore',
      useClass: InMemoryUserStore,
    },
  ],
})
export class UserModule {}
