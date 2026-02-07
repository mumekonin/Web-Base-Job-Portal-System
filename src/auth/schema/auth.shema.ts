import { Entity, Column, PrimaryGeneratedColumn, OneToOne, CreateDateColumn } from "typeorm";
import { UserRole } from "src/common/role.enum";import { JobSeekerProfile } from "src/Profile/shema/profile.shema";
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

  // Inverse side of the relationship
  @OneToOne(() => JobSeekerProfile, (profile) => profile.user)
  profile: JobSeekerProfile;

  @CreateDateColumn()
  createdAt: Date;
}
