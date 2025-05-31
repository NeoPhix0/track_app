import { Router } from 'express';
import { createOrder, updateOrderStatus, takeOrder } from '../controllers/userController';
import { authMiddleware } from '../middlewares/authMiddleware';
import { roleMiddleware } from '../middlewares/roleMiddleware';

const router = Router();

router.post('/newOrder', authMiddleware, roleMiddleware('Merchant'), createOrder);
router.patch('/status', authMiddleware, roleMiddleware('Courier'), updateOrderStatus);
router.put('/:id/take', authMiddleware, roleMiddleware('Courier'), takeOrder);

export default router;