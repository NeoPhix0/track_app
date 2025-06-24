import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { User } from "./User";
import { Wilaya } from "./Wilaya";

@Entity()
export class PricingMatrix {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => User, (user) => user.id)
  @JoinColumn({ name: "courier_id" })
  courier!: User;

  @ManyToOne(() => Wilaya, (wilaya) => wilaya.orderAsSource)
  @JoinColumn({ name: "source_wilaya" })
  sourceWilaya!: Wilaya;

  @ManyToOne(() => Wilaya, (wilaya) => wilaya.orderAsDestination)
  @JoinColumn({ name: "destination_wilaya" })
  destinationWilaya!: Wilaya;

  @Column("float")
  price!: number;

  @Column()
  duration!: number;
}
