import { Controller, Post,Body } from "@nestjs/common";
import { CreateUserDto } from "../dto/auth.dto";
import { AuthService } from "../service/auth.service";
@Controller("auth")
export class AuthController{
  constructor(
      private readonly authService:AuthService
  ){}
@Post("register")
 async createUser(@Body() createUserDto:CreateUserDto){
    const result = await this.authService.createUserAccount(createUserDto);
    return result;
 }
}