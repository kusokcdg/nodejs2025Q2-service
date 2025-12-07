import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.typeorm.entity';
import { TypeOrmUserStore } from './store/typeorm.user.storage';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [UserController],
  providers: [
    UserService,
    {
      provide: 'UserStore',
      useClass: TypeOrmUserStore,
    },
  ],
})
export class UserModule {}
