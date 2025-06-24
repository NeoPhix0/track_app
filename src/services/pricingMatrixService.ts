import { AppDataSource } from "../db";
import { PricingMatrix } from "../entities/PricingMatrix";
import { Repository } from "typeorm";

export class PricingMatrixService {
  private pricingMatrixRepo: Repository<PricingMatrix>;

  constructor() {
    this.pricingMatrixRepo = AppDataSource.getRepository(PricingMatrix);
  }

  async create(params: Partial<PricingMatrix>) {
    const newMatrix = this.pricingMatrixRepo.create(params);
    await this.pricingMatrixRepo.save(newMatrix);
    return newMatrix;
  }

  async findOneBy(params: Partial<PricingMatrix>) {
    return this.pricingMatrixRepo.findOneBy(params);
  }

  async findByCourierId(courierId: number) {
    return this.pricingMatrixRepo.find({
        where: { courier: { id: courierId } },
        relations: ['sourceWilaya', 'destinationWilaya'],
    });
  }
}
