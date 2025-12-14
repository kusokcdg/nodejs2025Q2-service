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
  async create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  @Get()
  async findAll() {
    return this.userService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    const foundUser = await this.userService.findOne(id);
    if (!foundUser) {
      throw new NotFoundException(`User with id ${id} doesnt exist.`);
    }
    return foundUser;
  }

  @UseInterceptors(ClassSerializerInterceptor)
  @Put(':id')
  async updatePassword(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() UpdatePasswordDto: UpdatePasswordDto,
  ) {
    if (!(await this.userService.findOne(id))) {
      throw new NotFoundException(`User with id ${id} doesnt exist.`);
    }
    if (
      !(await this.userService.comparePassword(
        id,
        UpdatePasswordDto.oldPassword,
      ))
    ) {
      throw new ForbiddenException('Old password is incorrect');
    }
    const updatedPassword = await this.userService.updatePassword(
      id,
      UpdatePasswordDto,
    );
    return updatedPassword;
  }

  @Delete(':id')
  @HttpCode(204)
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    const foundUser = await this.userService.findOne(id);
    if (!foundUser) {
      throw new NotFoundException(`User with id ${id} doesnt exist.`);
    }
    return this.userService.remove(id);
  }
}
