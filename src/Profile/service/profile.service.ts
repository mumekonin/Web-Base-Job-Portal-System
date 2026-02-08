import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { EmployePprofiles, JobSeekerProfile } from "../shema/profile.shema";
import { Repository } from "typeorm";
import { User } from "src/auth/schema/auth.shema";
import { employeProfileDto, JobSeekerProfileDto } from "../dtos/profile.dto";
import { Console } from "console";

@Injectable()
export class ProfileService {
  constructor(
    @InjectRepository(JobSeekerProfile)
    private readonly jobSeekerRepo: Repository<JobSeekerProfile>,
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    @InjectRepository(EmployePprofiles)
    private readonly empRepo: Repository<EmployePprofiles>

  ) { }
  async createJobSeekerProfile(userID: number, dto: JobSeekerProfileDto) {
    const user = await this.userRepo.findOne({ where: { id: userID } });
    console.log("id is", userID)
    if (!user) {
      throw new NotFoundException('User not found');
    }
    const existingProfile = await this.jobSeekerRepo.findOne({
      where: { user: { id: userID } },
    });
    console.log(existingProfile);
    if (existingProfile) {
      throw new BadRequestException('Profile already exists for this user');
    }
    if (!dto.education && !dto.experience && !dto.skills && !dto.address) {
      throw new BadRequestException('No profile data provided');
    }

    const profile = this.jobSeekerRepo.create({
      user: { id: userID },
      education: dto.education,
      experience: dto.experience,
      skills: dto.skills,
      address: dto.address,
      phoneNo: dto.phone
    });
    const savedProfile = await this.jobSeekerRepo.save(profile);
    return {
      message: "profile saved successfully",
      profile: savedProfile
    };
  }
  async createEmployeProfile(userID: number, dto: employeProfileDto) {
    const user = await this.userRepo.findOne({ where: { id: userID } });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    const existingProfile = await this.empRepo.findOne({
      where: { user: { id: userID } },
    });
    if (existingProfile) {
      throw new BadRequestException('Profile already exists for this employe');
    }
    if (!dto.companyAddress && !dto.companyName && !dto.phone) {
      throw new BadRequestException('No profile data provided');
    }
    const profile = this.empRepo.create({
      user: { id: userID },
      companyAddress: dto.companyAddress,
      companyName: dto.companyName,
      phoneNo: dto.phone
    });
    const savedProfile = await this.empRepo.save(profile);
    return {
      message: "profile saved successfully",
      profile: savedProfile
    };
  }
  async uploadCv(userId: number, file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('CV file is required');
    }
    const profile = await this.jobSeekerRepo.findOne({ where: { user: { id: userId } } });
    if (!profile) {
      throw new BadRequestException('Create profile before uploading CV');
    }
    profile.cvUrl = file.path;
    await this.jobSeekerRepo.save(profile);
    return {
      message: 'CV uploaded successfully',
      cvUrl: file.path
    };
  }
}