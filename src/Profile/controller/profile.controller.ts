import { Body, Controller, Post, Req, UploadedFile, UseGuards, UseInterceptors } from "@nestjs/common";
import { ProfileService } from "../service/profile.service";
import { JobSeekerProfileDto } from "../dtos/profile.dto";
import { UploadFileInterceptor } from "src/uploads/upload.intercepter";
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
   @Post('create')
   @UseGuards(AuthGuard('jwt'),DbRolesGuard)
   @Roles(UserRole.JOB_SEEKER)
  async createJopSeekerProfile(@Req() req:any, @Body() jobSeekerDto: JobSeekerProfileDto) {
    console.log(req.user);
    const userId = req.user.id;
    const result = await this.profileService.createJobSeekerProfile(userId, jobSeekerDto);
    return result;
  }
  @Post('cv')
  @UseGuards(AuthGuard('jwt'),DbRolesGuard)
  @Roles(UserRole.JOB_SEEKER)
  @UseInterceptors(UploadFileInterceptor())
  async uploadCv(@Req() req, @UploadedFile() file: Express.Multer.File) {
    console.log(file)
    return this.profileService.uploadCv(req.user.id, file);
  }
}