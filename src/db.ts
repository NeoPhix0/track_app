import "reflect-metadata";
import { DataSource } from "typeorm";
import * as dotenv from "dotenv";
import { User } from "./entities/User";
import { Order } from "./entities/Order";
import { Wilaya } from "./entities/Wilaya";
import { PricingMatrix } from "./entities/PricingMatrix";
import { Notification } from "./entities/Notification";
import { History } from "./entities/History";

dotenv.config();

export const AppDataSource = new DataSource({
  type: "mysql",
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 3306,
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: true,
  logging: false,
  entities: [User, Order, Wilaya, PricingMatrix, Notification, History],
  migrations: [],
  subscribers: [],
});
