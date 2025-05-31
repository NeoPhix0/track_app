import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Order } from './Order';

export enum UserRole {
    COURIER = 'Courier',
    MERCHANT = 'Merchant'
};

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ unique: true })
    email!: string;

    @Column()
    firstName!: string;

    @Column()
    lastName!: string;

    @Column()
    password!: string;

    @Column({ type: 'enum', enum: UserRole })
    role!: UserRole;

    @OneToMany(() => Order, (order) => order.merchant)
    merchantOrders!: Order[];

    @OneToMany(() => Order, (order) => order.courier)
    courierOrders!: Order[];
};