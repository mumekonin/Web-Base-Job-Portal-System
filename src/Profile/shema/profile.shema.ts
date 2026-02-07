import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn } from "typeorm";
import { ApprovalStatus } from "src/common/role.enum";
import { User } from "src/auth/schema/auth.shema";


@Entity("job_seeker_profiles")
export class JobSeekerProfile {
  @PrimaryGeneratedColumn()
  id: number;

  // Owning side
  @OneToOne(() => User, (user) => user.profile, { onDelete: "CASCADE" })
  @JoinColumn({ name: "userId" })
  user: User;

  @Column({ nullable: true })
  education: string;

  @Column({ type: "simple-json", nullable: true })
  skills: string[];

  @Column({ nullable: true })
  experience: string;

  @Column({ nullable: true })
  address: string;
 @Column({ nullable: true })
   phoneNo?: string;
 
  @Column({ nullable: true })
  cvUrl: string;

  @Column({
    type: "enum",
    enum: ApprovalStatus,
    default: ApprovalStatus.PENDING,
  })
  status: ApprovalStatus;
}