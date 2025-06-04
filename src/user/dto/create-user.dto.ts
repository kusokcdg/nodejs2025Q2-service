import { IsString, IsNotEmpty } from 'class-validator';
export class CreateUserDto {
  @IsString()
  @IsNotEmpty({ message: 'login is required' })
  login: string;

  @IsString()
  @IsNotEmpty({ message: 'password is required' })
  password: string;
}
