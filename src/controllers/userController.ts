import { Request, Response } from 'express';
import { AppDataSource } from '../db';
import { User } from '../entities/User';
import { Order, OrderStatus } from '../entities/Order';
import crypto from 'crypto';

export const createOrder = async (req: Request, res: Response) => {
    const {
        description,
        p_wheight,
        p_length,
        p_width,
        p_height,
        price,
        destination,
        source,
    } = req.body;

    try {
        const merchantId = req.user?.id;

        if (!merchantId) {
            return res.status(403).json({ message: 'Merchant ID missing from token' });
        }

        const userRepo = AppDataSource.getRepository(User);
        const orderRepo = AppDataSource.getRepository(Order);

        const merchant = await userRepo.findOneBy({ id: merchantId });
        if (!merchant) {
            return res.status(404).json({ message: 'Merchant not found' });
        }

        let newOrder = orderRepo.create({
            description,
            p_wheight,
            p_length,
            p_width,
            p_height,
            price,
            source,
            destination,
            merchant,
        });

        newOrder = await orderRepo.save(newOrder);

        const hash = crypto.createHash('sha256').update(String(newOrder.id)).digest('hex');
        newOrder.trackId = hash.slice(0, 6).toUpperCase();

        await orderRepo.save(newOrder);

        res.status(201).json({ message: 'Order registred successfully', trackId: newOrder.trackId });
    } catch (error) {
        console.error('Order registration error: ', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

export const updateOrderStatus = async (req: Request, res: Response) => {
    const orderId = parseInt(req.params.id);
    const { status } = req.body;

    if (!Object.values(OrderStatus).includes(status)) {
        return res.status(400).json({ message: 'Invalid status value' });
    }

    try {
        const orderRepo = AppDataSource.getRepository(Order);
        const order = await orderRepo.findOne({
            where: {id: orderId },
            relations: ['Courier'],
        });

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        if (req.user?.role === 'Courier' && order.courier?.id !== req.user?.id) {
            return res.status(403).json({ message: 'Not authorized to update this order' });
        }

        order.status = status;
        await orderRepo.save(order);

        return res.status(200).json({ message: 'Order status updated', order});
    } catch (error) {
        console.error('Error updating order status: ', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};

export const takeOrder = async (req: Request, res: Response) => {
    try {
        const orderId = parseInt(req.params.id);
        const courierId = req.user?.id;

        if (!courierId || isNaN(orderId)) {
            return res.status(400).json({ message: 'Invalide identiant'});
        }

        const orderRepo = AppDataSource.getRepository(Order);
        const userRepo = AppDataSource.getRepository(User);

        const order = await orderRepo.findOneBy({ id: orderId });

        if (!order) {
            return res.status(404).json({ message: 'Order not found'});
        }

        if (order.courier) {
            return res.status(409).json({ message: 'Order assigned'});
        }

        const courier = await userRepo.findOneBy({ id: courierId });

        if (!courier) {
            return res.status(404).json({ message: 'Courier not found' });
        }

        order.courier = courier;
        order.status = OrderStatus.PICKED_UP;

        await orderRepo.save(order);

        return res.status(200).json({ message: 'Order assigned successfully'});
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Internal server error'});
    }
}