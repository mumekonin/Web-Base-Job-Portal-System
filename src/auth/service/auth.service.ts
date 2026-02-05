import { BadRequestException, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "../schema/auth.shema";
import { Repository } from "typeorm";
import { CreateUserDto } from "../dto/auth.dto";
import * as bcrypt from 'bcrypt';
import { UserRole } from "src/common/role.enum";
@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>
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
  }