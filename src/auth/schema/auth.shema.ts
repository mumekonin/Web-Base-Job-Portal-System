import { Entity, Column, PrimaryGeneratedColumn, OneToOne, CreateDateColumn } from "typeorm";
import { UserRole } from "src/common/role.enum";import { EmployePprofiles, JobSeekerProfile } from "src/Profile/shema/profile.shema";
;

@Entity("users")
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  fullName: string;

  @Column({ unique: true })
  username: string;

  @Column({ select: false })
  password: string;

  @Column({ unique: true })
  email: string;
  @Column({
    type: "enum",
    enum: UserRole,
    default: UserRole.JOB_SEEKER,
  })
  role: UserRole;
  @CreateDateColumn()
  createdAt: Date;

  // Inverse side of the relationship
  @OneToOne(() => EmployePprofiles, (profile) => profile.user)
  profile: EmployePprofiles;
  @OneToOne(() => EmployePprofiles, (EmpProfile) => EmpProfile.user)
  EmpProfile: EmployePprofiles;

}
