import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  JoinColumn,
} from "typeorm";
import { Order } from "./Order";

@Entity()
export class Wilaya {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  code!: number;

  @Column({ unique: true })
  name!: string;

  @OneToMany(() => Order, (order) => order.source)
  @JoinColumn({ name: "order_as_source" })
  orderAsSource!: Order[];

  @OneToMany(() => Order, (order) => order.destination)
  @JoinColumn({ name: "order_as_destination" })
  orderAsDestination!: Order[];
}
