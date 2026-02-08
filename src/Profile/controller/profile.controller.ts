import { Body, Controller, Post, Req, UploadedFile, UseGuards, UseInterceptors } from "@nestjs/common";
import { ProfileService } from "../service/profile.service";
import { employeProfileDto, JobSeekerProfileDto } from "../dtos/profile.dto";
import { UploadFileInterceptor } from "src/upload/upload.intercepter";
import { JwtAuthGuard } from "src/common/guards/jwt.guard";
import { AuthGuard } from "@nestjs/passport";
import { DbRolesGuard } from "src/common/guards/userRole.guards";
import { Roles } from "src/common/decorators/roles.decoraters";
import { UserRole } from "src/common/role.enum";
@Controller('profile')
export class ProfileController {
  constructor(
    private readonly profileService: ProfileService
  ) { }
   @Post('create-jop-seeke-seeker-profile')
   @UseGuards(AuthGuard('jwt'),DbRolesGuard)
   @Roles(UserRole.JOB_SEEKER)
  async createJopSeekerProfile(@Req() req:any, @Body() jobSeekerDto: JobSeekerProfileDto) {
    const userId = req.user.userId;
    console.log("userId is",userId)
    const result = await this.profileService.createJobSeekerProfile(userId, jobSeekerDto);
    return result;
  }
  @Post('create-employe-profile')
   @UseGuards(AuthGuard('jwt'),DbRolesGuard)
   @Roles(UserRole.EMPLOYER)
  async createEmployeProfile(@Req() req:any, @Body() empDto:employeProfileDto) {
    const userId = req.user.userId;
    console.log("userId is",userId)
    const result = await this.profileService.createEmployeProfile(userId, empDto);
    return result;
  }
  @Post('cv')
  @UseGuards(AuthGuard('jwt'),DbRolesGuard)
  @Roles(UserRole.JOB_SEEKER)
  @UseInterceptors(UploadFileInterceptor())
  async uploadCv(@Req() req:any, @UploadedFile() file: Express.Multer.File) {
    return this.profileService.uploadCv(req.user.userId, file);
  }
}