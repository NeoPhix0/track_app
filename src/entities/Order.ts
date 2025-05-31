import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne } from 'typeorm';
import { Wilaya } from './Wilaya';
import { User } from './User';

export enum OrderStatus {
    PENDING = 'Pending',
    PICKED_UP = 'Picked up',
    IN_TRANSIT = 'In transit',
    DELIVRED = 'Delivred'
};

@Entity()
export class Order {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ unique: true, default: '' })
    trackId!: string;

    @Column()
    description!: string;

    @Column('float')
    p_wheight!: number;

    @Column('float')
    p_length!: number;

    @Column('float')
    p_width!: number;

    @Column('float')
    p_height!: number;

    @Column('float')
    price!: number;

    @ManyToOne(() => Wilaya, (wilaya) => wilaya.orderAsSource)
    source!: Wilaya;

    @ManyToOne(() => Wilaya, (wilaya) => wilaya.orderAsDestination)
    destination!: Wilaya;

    @ManyToOne(() => User, (user) => user.merchantOrders)
    merchant!: User;

    @ManyToOne(() => User, (user) => user.courierOrders, { nullable: true })
    courier!: User;
    
    @Column({ type: 'enum', enum: OrderStatus, default: OrderStatus.PENDING })
    status!: OrderStatus;

    @CreateDateColumn()
    createdAt!: Date;
};