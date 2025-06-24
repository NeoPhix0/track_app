import {
  PrimaryGeneratedColumn,
  Column,
  Entity,
  CreateDateColumn,
  OneToOne,
  JoinColumn,
} from "typeorm";
import { Order } from "./Order";

@Entity()
export class History {
  @PrimaryGeneratedColumn()
  id!: number;

  @OneToOne(() => Order, (order) => order.history)
  @JoinColumn({ name: "order_id" })
  order!: Order;

  @Column({
    type: "enum",
    enum: ["Pending", "Picked up", "In transit", "Delivred", "Cancelled"],
    name: "order_status",
    nullable: false,
  })
  status!: string;

  @Column({ type: "text", name: "action_description" })
  actionDescription!: string;

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;
}
