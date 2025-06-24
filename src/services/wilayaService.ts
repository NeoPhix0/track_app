import { AppDataSource } from "../db";
import { Wilaya } from "../entities/Wilaya";
import { Repository } from "typeorm";

export class WilayaService {
  private wilayaRepo: Repository<Wilaya>;

  constructor() {
    this.wilayaRepo = AppDataSource.getRepository(Wilaya);
  }

  async findOneBy(params: Partial<Wilaya>) {
    return this.wilayaRepo.findOneBy(params);
  }

  async findAll(options?: { where?: Partial<Wilaya>; relations?: string[] }) {
    return this.wilayaRepo.find({
      where: options?.where,
      relations: options?.relations,
    });
  }

  async create(params: Partial<Wilaya>) {
    const newWilaya = this.wilayaRepo.create(params);
    return this.wilayaRepo.save(newWilaya);
  }

  async update(id: number, params: Partial<Wilaya>) {
    return this.wilayaRepo.update(id, params);
  }

  async delete(id: number) {
    return this.wilayaRepo.delete(id);
  }
}
