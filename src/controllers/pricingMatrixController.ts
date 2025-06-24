import { Request, Response } from "express";
import { PricingMatrixService } from "../services/pricingMatrixService";
import { AppDataSource } from "../db";
import { User } from "../entities/User";
import { Wilaya } from "../entities/Wilaya";

export class PricingMatrixController {
  private pricingMatrixService: PricingMatrixService;

  constructor() {
    this.pricingMatrixService = new PricingMatrixService();
  }

  public createMatrix = async (req: Request, res: Response) => {
    try {
      const courierId = req.user?.id;
      const { sourceWilaya, destinationWilaya, price } = req.body;
      if (!courierId || !sourceWilaya || !destinationWilaya || !price) {
        return res.status(400).json({ message: "Missing data" });
      }
      const courier = await AppDataSource.getRepository(User).findOneBy({
        id: courierId,
      });
      const source = await AppDataSource.getRepository(Wilaya).findOneBy({
        id: sourceWilaya,
      });
      const destination = await AppDataSource.getRepository(Wilaya).findOneBy({
        id: destinationWilaya,
      });
      if (!courier || !source || !destination) {
        return res.status(404).json({ message: "Courier or Wilaya not found" });
      }
      const newMatrix = await this.pricingMatrixService.create({
        courier,
        sourceWilaya: source,
        destinationWilaya: destination,
        price,
      });
      return res
        .status(201)
        .json({ message: "Pricing matrix created", newMatrix });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Internal server error" });
    }
  };

  public updateMatrix = async (req: Request, res: Response) => {
    try {
      const matrixId = parseInt(req.params.id);
      const { price } = req.body;
      if (!matrixId || !price) {
        return res.status(400).json({ message: "Missing data" });
      }
      const matrix = await this.pricingMatrixService.findOneBy({
        id: matrixId,
      });
      if (!matrix) {
        return res.status(404).json({ message: "Pricing matrix not found" });
      }
      matrix.price = price;
      await AppDataSource.getRepository(matrix.constructor.name).save(matrix);
      return res
        .status(200)
        .json({ message: "Pricing matrix updated", matrix });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Internal server error" });
    }
  };

  public getCourierPricingMatrix = async (req: Request, res: Response) => {
    const courierId = req.user?.id;

    try {
      if (typeof courierId !== "number") {
        return res.status(400).json({ message: "Invalid courier ID" });
      }

      const matrices = await this.pricingMatrixService.findByCourierId(
        courierId
      );

      if (!matrices || matrices.length === 0) {
        return res
          .status(404)
          .json({ message: "No pricing matrices found for this courier" });
      }

      return res.status(200).json(matrices);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Internal server error" });
    }
  };
}
