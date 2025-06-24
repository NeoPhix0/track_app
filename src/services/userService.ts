import { AppDataSource } from "../db";
import { User } from "../entities/User";
import { Repository } from "typeorm";
import { QueryDeepPartialEntity } from "typeorm/query-builder/QueryPartialEntity";

export class UserService {
  private userRepo: Repository<User>;

  constructor() {
    this.userRepo = AppDataSource.getRepository(User);
  }

  async findOneBy(params: Partial<User>) {
    return this.userRepo.findOneBy(params);
  }

  async create(params: Partial<User>) {
    const newUser = this.userRepo.create(params);
    await this.userRepo.save(newUser);
  }

  async update(id: number, params: QueryDeepPartialEntity<User>) {
    await this.userRepo.update(id, params);
  }
};
