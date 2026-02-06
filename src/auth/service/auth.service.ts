import { BadRequestException, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "../schema/auth.shema";
import { Repository } from "typeorm";
import { CreateUserDto, LoginDto } from "../dto/auth.dto";
import * as bcrypt from 'bcrypt';
import { UserRole } from "src/common/role.enum";
import { Utils } from "src/common/utils";
@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    private readonly utils: Utils

  ) { }
  async createUserAccount(createUserDto: CreateUserDto) {
    const existingUser = await this.userRepo.findOne({ where: [{ username: createUserDto.username }, { email: createUserDto.email }] });
    if (existingUser) {
      if (existingUser.username === createUserDto.username) {
        throw new BadRequestException('Username is already taken');
      }
      if (existingUser.email === createUserDto.email) {
        throw new BadRequestException('Email is already registered');
      }
    }
    //hashed password
    const hashedPwd = await bcrypt.hash(createUserDto.password, 10);
    const newUser = this.userRepo.create({
      fullName: createUserDto.fullName,
      username: createUserDto.username,
      password: hashedPwd,
      email: createUserDto.email,
      phoneNo: createUserDto.phone,
      role: UserRole.JOB_SEEKER
    });
    const savedaUser = await this.userRepo.save(newUser);
    return {
      Message: "user registor successfully",
      userInfo: savedaUser
    }
  }
  async userLogin(loginDto: LoginDto) {
    const existingUser = await this.userRepo.findOne({ where: {username: loginDto.username } })
    if (!existingUser) {
      throw new BadRequestException("user i not found")
    }
    //comper password 
    const isMatch = await bcrypt.compare(loginDto.password, existingUser.password);
    if (!isMatch) {
      throw new BadRequestException("in correct password")
    }
    //prepare jwtData
    const jwtData = {
      userId: existingUser.id,
      username: existingUser.username,
      role: existingUser.role
    }
    const generatedJwtToken = Utils.generateJwtToken(jwtData);
    return {
      token: generatedJwtToken
    };
  }
async createEmployeAccount(createUserDto: CreateUserDto) {
  console.log(createUserDto);
const existingEmploye = await this.userRepo.findOne({
   where: [
    { username:createUserDto.username },
    { email:createUserDto.email },
  ],
});
    if (existingEmploye) {
      if (existingEmploye.username === createUserDto.username) {
        throw new BadRequestException('Username is already taken');
      }
      if (existingEmploye.email === createUserDto.email) {
        throw new BadRequestException('Email is already registered');
      }
    }
    //hashed password
    const hashedPwd = await bcrypt.hash(createUserDto.password, 10);
    const newUser = this.userRepo.create({
      fullName: createUserDto.fullName,
      username: createUserDto.username,
      password: hashedPwd,
      email: createUserDto.email,
      phoneNo: createUserDto.phone,
      role: UserRole.EMPLOYER
    });
    const savedaUser = await this.userRepo.save(newUser);
    return {
      Message: "Employe registor successfully",
      userInfo: savedaUser
    }
  }
}