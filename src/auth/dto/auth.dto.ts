import { IsEmail, IsNotEmpty, IsOptional, IsPhoneNumber, IsString, MinLength } from "class-validator";

export class CreateUserDto{
  @IsEmail()
  email: string;
  @IsString()
  @MinLength(6)
  password: string;
  @IsString()
  @IsNotEmpty()
  fullName: string;
  @IsOptional()
  @IsPhoneNumber()
  phone?: string;
  @IsString()
  username:string;
}