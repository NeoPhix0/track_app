import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  OneToOne,
} from "typeorm";
import { Wilaya } from "./Wilaya";
import { User } from "./User";
import { History } from "./History";

export enum OrderStatus {
  PENDING = "Pending",
  PICKED_UP = "Picked up",
  IN_TRANSIT = "In transit",
  DELIVRED = "Delivred",
  CANCELLED = "Cancelled",
}

@Entity()
export class Order {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true, default: "", name: "track_id" })
  trackId!: string;

  @Column()
  description!: string;

  @Column("float")
  p_wheight!: number;

  @Column("float")
  p_length!: number;

  @Column("float")
  p_width!: number;

  @Column("float")
  p_height!: number;

  @Column("float")
  price!: number;

  @ManyToOne(() => Wilaya, (wilaya) => wilaya.orderAsSource)
  source!: Wilaya;

  @ManyToOne(() => Wilaya, (wilaya) => wilaya.orderAsDestination)
  destination!: Wilaya;

  @ManyToOne(() => User, (user) => user.merchantOrders)
  @JoinColumn({ name: "merchant_id" })
  merchant!: User;

  @ManyToOne(() => User, (user) => user.courierOrders, { nullable: true })
  @JoinColumn({ name: "courier_id" })
  courier!: User;

  @Column({ type: "enum", enum: OrderStatus, default: OrderStatus.PENDING })
  status!: OrderStatus;

  @CreateDateColumn()
  @JoinColumn({ name: "created_at" })
  createdAt!: Date;

  @OneToOne(() => History, (history) => history.order, { nullable: true })
  @JoinColumn({ name: "history" })
  history!: History;
}
