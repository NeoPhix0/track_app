import {
  PrimaryGeneratedColumn,
  Column,
  Entity,
  CreateDateColumn,
  OneToOne,
  JoinColumn,
} from "typeorm";
import { Order, OrderStatus } from "./Order";

@Entity()
export class History {
  @PrimaryGeneratedColumn()
  id!: number;

  @OneToOne(() => Order, (order) => order.history)
  @JoinColumn({ name: "order_id" })
  order!: Order;

  @Column({ type: "enum", enum: OrderStatus, name: "order_status" })
  status!: OrderStatus;

  @Column({ type: "text", name: "action_description" })
  actionDescription!: string;

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;
}
