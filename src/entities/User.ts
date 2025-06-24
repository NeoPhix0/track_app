import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  OneToMany,
  JoinColumn,
} from "typeorm";
import { Order } from "./Order";
import { Notification } from "./Notification";

export enum UserRole {
  ADMIN = "Admin",
  COURIER = "Courier",
  MERCHANT = "Merchant",
}

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  email!: string;

  @Column({ name: "first_name" })
  firstName!: string;

  @Column({ name: "last_name" })
  lastName!: string;

  @Column()
  password!: string;

  @Column({ type: "enum", enum: UserRole })
  role!: UserRole;

  @OneToMany(() => Order, (order) => order.merchant)
  @JoinColumn({ name: "merchant_orders" })
  merchantOrders!: Order[];

  @OneToMany(() => Order, (order) => order.courier)
  @JoinColumn({ name: "courier_orders" })
  courierOrders!: Order[];

  @OneToMany(() => Notification, (notification) => notification.user)
  notifications!: Notification[];
}
