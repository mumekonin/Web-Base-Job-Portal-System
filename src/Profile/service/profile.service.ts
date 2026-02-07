import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { JobSeekerProfile } from "../shema/profile.shema";
import { Repository } from "typeorm";
import { User } from "src/auth/schema/auth.shema";
import { JobSeekerProfileDto } from "../dtos/profile.dto";

@Injectable()
export class ProfileService{
  constructor(
          @InjectRepository(JobSeekerProfile)
          private readonly jobSeekerRepo:Repository<JobSeekerProfile>,
          @InjectRepository(User)
          private readonly userRepo:Repository<User>
  ){}
async createJobSeekerProfile(userID: number, dto: JobSeekerProfileDto) {
  const user = await this.userRepo.findOne({ where: { id: userID } });
  if (!user) {
    throw new NotFoundException('User not found');
  }
  const existingProfile = await this.jobSeekerRepo.findOne({ where: { user: { id: userID } } });
  if (existingProfile) {
    throw new BadRequestException('Profile already exists for this user');
  }
  if (!dto.education && !dto.experience && !dto.skills && !dto.address) {
    throw new BadRequestException('No profile data provided');
  }

  const profile = this.jobSeekerRepo.create({
    user: user, 
    education: dto.education,
    experience: dto.experience,
    skills: dto.skills,
    address: dto.address,
    phoneNo:dto.phone
  });

  return await this.jobSeekerRepo.save(profile);
}
  async uploadCv(userId: number, file: Express.Multer.File) {
    if (!file) throw new BadRequestException('CV file is required');
    const profile = await this.jobSeekerRepo.findOne({ where: { user: { id: userId } } });
    if (!profile) throw new BadRequestException('Create profile before uploading CV');
    profile.cvUrl = file.path;
    await this.jobSeekerRepo.save(profile);
    return { message: 'CV uploaded successfully', cvUrl: file.path };
  }
}