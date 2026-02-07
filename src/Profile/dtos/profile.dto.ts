import { IsOptional, IsString, IsArray, IsNotEmpty } from 'class-validator';

export class JobSeekerProfileDto {
  @IsString()
  education: string;
  @IsArray()
  skills: string[];
  @IsString()
  experience: string;
  @IsString()
  address: string;
  @IsString()
   phone?: string;
}