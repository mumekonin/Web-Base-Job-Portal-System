import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { EmployePprofiles, JobSeekerProfile } from "./shema/profile.shema";
import { ProfileController } from "./controller/profile.controller";
import { ProfileService } from "./service/profile.service";
import { User } from "src/auth/schema/auth.shema";

@Module({
  imports: [
      TypeOrmModule.forFeature([JobSeekerProfile,User,EmployePprofiles])
  ],
  controllers: [ProfileController],
  providers: [ProfileService,]
}) export class ProfileModule { }