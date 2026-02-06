import { Module } from "@nestjs/common";
import { AuthService } from "./service/auth.service";
import { AuthController } from "./controller/auth.controller";

import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "./schema/auth.shema";
import { Utils } from "src/common/utils";

@Module({
  imports: [
      TypeOrmModule.forFeature([User])
  ],
  controllers: [AuthController],
  providers: [AuthService,Utils]
}) export class AuthModule { }