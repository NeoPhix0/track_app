import { Request, Response } from "express";
import { AppDataSource } from "../db";
// import { User } from "../entities/User";
import { OrderStatus } from "../entities/Order";
import { OrderService } from "../services/orderService";
import { UserService } from "../services/userService";
import { randomBytes } from "crypto";
import { History } from "../entities/History";

export class OrderController {
  private orderService;
  private userService;

  constructor() {
    this.orderService = new OrderService();
    this.userService = new UserService();
  }

  public createOrder = async (req: Request, res: Response) => {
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
        return res
          .status(403)
          .json({ message: "Merchant ID missing from token" });
      }

      // const userRepo = AppDataSource.getRepository(User);
      // const orderRepo = AppDataSource.getRepository(Order);

      // const merchant = await this.orderService.findMerchant({ id: merchantId });
      /* if (!merchant) {
        return res.status(404).json({ message: "Merchant not found" });
      }*/

      const newOrder = await this.orderService.create({
        description,
        trackId: randomBytes(32).toString("hex").substring(0, 10).toUpperCase(),
        p_wheight,
        p_length,
        p_width,
        p_height,
        price,
        source,
        destination,
        merchantId,
      });
      res.status(201).json({
        message: "Order registred successfully",
        newOrder,
      });
    } catch (error) {
      console.error("Order registration error: ", error);
      res.status(500).json({ message: "Internal server error" });
    }
  };

  public updateOrderStatus = async (req: Request, res: Response) => {
    const orderId = parseInt(req.params.id);
    const { status, reason } = req.body;

    if (!Object.values(OrderStatus).includes(status as OrderStatus)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    try {
      const order = await this.orderService.findOneBy(
        { id: orderId },
        { relations: ["courier"] }
      );

      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }

      if (
        (status === OrderStatus.CANCELLED && !reason) ||
        reason.trim() === ""
      ) {
        return res
          .status(400)
          .json({ message: "Cancellation reason is required" });
      }

      if (order.status !== status) {
        const previousStatus = order.status;
        await this.orderService.update({ id: orderId }, { status: status });

        // Create a history entry for the order status change
        const historyRepo = AppDataSource.getRepository(History);
        let actionDescription = `Order status changed from ${previousStatus} to ${status}`;
        if (status === OrderStatus.CANCELLED) {
          actionDescription += `. Cancelled due to: ${reason}`;
        }

        const historyEntry = historyRepo.create({
          order: order,
          status: status,
          actionDescription: actionDescription,
        });
        await historyRepo.save(historyEntry);
      }

      const updatedOrder = await this.orderService.findOneBy(
        { id: orderId },
        { relations: ["courier"] }
      );

      return res
        .status(200)
        .json({ message: "Order status updated", updatedOrder });
    } catch (error) {
      console.error("Error updating order status: ", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  };

  public takeOrder = async (req: Request, res: Response) => {
    try {
      const orderId = parseInt(req.params.id);
      const courierId = req.user?.id;

      if (!courierId || isNaN(orderId)) {
        return res.status(400).json({ message: "Invalide identiant" });
      }

      const order = await this.orderService.findOneBy({ id: orderId });

      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }

      if (order.courier) {
        return res.status(409).json({ message: "Order assigned" });
      }

      const courier = await this.userService.findOneBy({ id: courierId });

      if (!courier) {
        return res.status(404).json({ message: "Courier not found" });
      }

      await this.orderService.update(
        { id: orderId },
        { courier: courier, status: OrderStatus.PICKED_UP }
      );

      return res.status(200).json({ message: "Order assigned successfully" });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Internal server error" });
    }
  };
}
