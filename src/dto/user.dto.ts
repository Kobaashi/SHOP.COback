import { IsDate, IsEmail, IsString, MinLength } from 'class-validator';

export class UserDTO {
  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(2)
  name!: string;

  @IsString()
  password: string;
}
