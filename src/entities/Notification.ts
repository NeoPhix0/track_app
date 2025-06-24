import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  JoinColumn,
} from "typeorm";
import { User } from "./User";

export enum NotificationType {
  ORDER_STATUS = "OrderStatus",
  NEW_MISSION = "NewMission",
  GENERAL = "General",
  RATING = "Rating",
}

@Entity()
export class Notification {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => User, (user) => user.id)
  @JoinColumn({ name: "user_id" })
  user!: User;

  @Column({ type: "enum", enum: NotificationType, name: "notification_type" })
  type!: NotificationType;

  @Column({ name: "notification_message" })
  message!: string;

  @Column({ default: false, name: "is_read" })
  isRead!: boolean;

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;
}
