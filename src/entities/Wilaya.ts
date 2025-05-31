import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Order } from './Order';

@Entity()
export class Wilaya {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ unique: true })
    code!: number;

    @Column({ unique: true })
    name!: string;

    @OneToMany(() => Order, (order) => order.source)
    orderAsSource!: Order[];

    @OneToMany(() => Order, (order) => order.destination)
    orderAsDestination!: Order[];
};