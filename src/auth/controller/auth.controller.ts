import { Controller, Post,Body, UseGuards,Get,Req } from "@nestjs/common";
import { CreateUserDto, LoginDto } from "../dto/auth.dto";
import { AuthService } from "../service/auth.service";
import { JwtAuthGuard } from "src/common/guards/jwt.guard";
import { DbRolesGuard } from "src/common/guards/userRole.guards";
import { Roles } from "src/common/decorators/roles.decoraters";
import { UserRole } from "src/common/role.enum";
import { AuthGuard } from "@nestjs/passport";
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
 @UseGuards(AuthGuard('jwt'),DbRolesGuard)
 @Roles(UserRole.ADMIN)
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
@Get('me')
@JwtAuthGuard()
getMe(@Req() req) {
  return req.user;
 }
}