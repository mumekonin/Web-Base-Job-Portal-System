import { Controller, Post,Body } from "@nestjs/common";
import { CreateUserDto, LoginDto } from "../dto/auth.dto";
import { AuthService } from "../service/auth.service";
import { JwtAuthGuard } from "src/common/guards/jwt.guard";
@Controller("auth")
export class AuthController{
  constructor(
      private readonly authService:AuthService
  ){}
 @Post("registerUser")
 async createUser(@Body() createUserDto:CreateUserDto){
    const result = await this.authService.createUserAccount(createUserDto);
    return result;
 }
 //@JwtAuthGuard()
 @Post("registerEmploye")
 async createEmployeAcount(@Body() createEmpDto:CreateUserDto){
    const result = await this.authService.createEmployeAccount(createEmpDto)
    return result;
 }
 @Post("login")
 async userLogin(@Body() loginDto:LoginDto){
  const result =await this.authService.userLogin(loginDto);
  return result;
 }
}