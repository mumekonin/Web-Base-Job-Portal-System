import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn } from "typeorm";
import { ApprovalStatus } from "src/common/role.enum";
import { User } from "src/auth/schema/auth.shema";
@Entity("job_seeker_profiles")
export class JobSeekerProfile {
  @PrimaryGeneratedColumn()
  id: number;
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
  @OneToOne(() => User, (user) => user.profile, { onDelete: "CASCADE", eager: true, })
  @JoinColumn({ name: "userId" })
  user: User;
}
@Entity("employe_profiles")
export class EmployePprofiles {
  @PrimaryGeneratedColumn()
  id: number;
  @Column()
  companyName: String;
  @Column()
  companyAddress: String;
  @Column()
  phoneNo?: string;
  @Column({ nullable: true })
  @Column({
    type: "enum",
    enum: ApprovalStatus,
    default: ApprovalStatus.PENDING,
  })
  status: ApprovalStatus;
  @OneToOne(()=>User,(user)=>user.EmpProfile, { onDelete: "CASCADE", eager: true, })
  @JoinColumn({ name: "userId" })
  user: User;
}