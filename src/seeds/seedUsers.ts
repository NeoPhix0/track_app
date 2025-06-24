import { AppDataSource } from "../db";
import { User, UserRole } from "../entities/User";
import { Order } from "../entities/Order";
import { Notification } from "../entities/Notification";
import { PricingMatrix } from "../entities/PricingMatrix";
import bcrypt from "bcrypt";

async function seedUsers() {
  await AppDataSource.initialize();
  const userRepo = AppDataSource.getRepository(User);
  const orderRepo = AppDataSource.getRepository(Order);
  const notificationRepo = AppDataSource.getRepository(Notification);
  const pricingMatrixRepo = AppDataSource.getRepository(PricingMatrix);

  await notificationRepo.createQueryBuilder().delete().execute();
  await pricingMatrixRepo.createQueryBuilder().delete().execute();
  await orderRepo.createQueryBuilder().delete().execute();
  await userRepo.createQueryBuilder().delete().execute();
  console.log("Cleared existing data!");

  await notificationRepo.query("ALTER TABLE notification AUTO_INCREMENT = 1");
  await pricingMatrixRepo.query(
    "ALTER TABLE pricing_matrix AUTO_INCREMENT = 1"
  );
  await orderRepo.query("ALTER TABLE `order` AUTO_INCREMENT = 1");
  await userRepo.query("ALTER TABLE user AUTO_INCREMENT = 1");
  console.log("Reset sequences!");

  const admin = userRepo.create({
    email: "admin@example.com",
    firstName: "Admin",
    lastName: "User",
    password: await bcrypt.hash("admin123", 10),
    role: UserRole.ADMIN,
  });

  const couriers = [1, 2, 3].map((i) =>
    userRepo.create({
      email: `courier${i}@example.com`,
      firstName: `Courier${i}`,
      lastName: `User${i}`,
      password: bcrypt.hashSync(`courier${i}pass`, 10),
      role: UserRole.COURIER,
    })
  );

  await userRepo.save([admin, ...couriers]);
  console.log("Seeded admin and 3 couriers!");
  process.exit(0);
}

seedUsers().catch((error) => {
    console.error("Error seeding users:", error);
    process.exit(1);
});
