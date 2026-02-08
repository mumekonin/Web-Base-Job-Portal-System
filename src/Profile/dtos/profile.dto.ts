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
export class employeProfileDto{
  @IsString()
  companyName:string;
  @IsString()
  companyAddress: String;
  @IsString()
  phone?: string;
}