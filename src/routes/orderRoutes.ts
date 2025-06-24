import { Router } from "express";
import { OrderController } from "../controllers/orderController";
import { authMiddleware } from "../middlewares/authMiddleware";
import { roleMiddleware } from "../middlewares/roleMiddleware";

const router: Router = Router();
const orderController = new OrderController();

router.post(
  "/new",
  authMiddleware,
  roleMiddleware("Merchant"),
  orderController.createOrder
);
router.patch(
  "/:id/status",
  authMiddleware,
  roleMiddleware("Courier"),
  orderController.updateOrderStatus
);
router.put(
  "/:id/take",
  authMiddleware,
  roleMiddleware("Courier"),
  orderController.takeOrder
);

export default router;
