import { UserRole } from "src/common/role.enum";
import {Column, CreateDateColumn, Entity, PrimaryGeneratedColumn} from "typeorm";
@Entity("users")   //users is the database name
export class User{  //User reperesent single record
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  fullName: string;

  @Column({ unique: true })
  username: string;

  @Column()
  password: string;

  @Column({ unique: true })
  email: string;

  @Column({ nullable: true })
  phoneNo?: string;

  @Column({
    type: "enum",
    enum: UserRole,
    default: UserRole.JOB_SEEKER,
  })
  role: UserRole;

  @CreateDateColumn()
  createdAt: Date;


}
