import { AppDataSource } from "../db";
import { Order } from "../entities/Order";
import { Repository } from "typeorm";

export class OrderService {
  private orderRepo: Repository<Order>;

  constructor() {
    this.orderRepo = AppDataSource.getRepository(Order);
  }

  async findOneBy(params: Partial<Order>, options?: object) {
    if (options) {
        return this.orderRepo.findOne({
            where: params,
            ...options,
        });
    }
    return this.orderRepo.findOneBy(params);
  }

  async create(input: object) {
    const newOrder = this.orderRepo.create(input);
    return this.orderRepo.save(newOrder);
  }

  async update(condition: Partial<Order>, value: Partial<Order>) {
    return this.orderRepo.update(condition, value);
  }
}
