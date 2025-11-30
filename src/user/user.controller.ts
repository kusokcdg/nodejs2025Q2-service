import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Put,
  ParseUUIDPipe,
  NotFoundException,
  ForbiddenException,
  HttpCode,
  UseInterceptors,
  ClassSerializerInterceptor,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdatePasswordDto } from './dto/update-user-password.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @UseInterceptors(ClassSerializerInterceptor)
  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  @Get()
  findAll() {
    return this.userService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    const foundUser = this.userService.findOne(id);
    if (!foundUser) {
      throw new NotFoundException(`User with id ${id} doesnt exist.`);
    }
    return foundUser;
  }

  @UseInterceptors(ClassSerializerInterceptor)
  @Put(':id')
  updatePassword(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() UpdatePasswordDto: UpdatePasswordDto,
  ) {
    if (!this.userService.findOne(id)) {
      throw new NotFoundException(`User with id ${id} doesnt exist.`);
    }
    if (!this.userService.comparePassword(id, UpdatePasswordDto.oldPassword)) {
      throw new ForbiddenException('Old password is incorrect');
    }
    const updatedPassword = this.userService.updatePassword(
      id,
      UpdatePasswordDto,
    );
    return updatedPassword;
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseUUIDPipe) id: string) {
    const foundUser = this.userService.findOne(id);
    if (!foundUser) {
      throw new NotFoundException(`User with id ${id} doesnt exist.`);
    }
    return this.userService.remove(id);
  }
}
