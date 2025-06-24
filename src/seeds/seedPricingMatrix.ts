import { AppDataSource } from "../db";
import { PricingMatrix } from "../entities/PricingMatrix";
import { Wilaya } from "../entities/Wilaya";
import { User, UserRole } from "../entities/User";

async function seedPricingMatrix() {
  await AppDataSource.initialize();
  const pricingMatrixRepo = AppDataSource.getRepository(PricingMatrix);
  const wilayas = await AppDataSource.getRepository(Wilaya).find();
  const couriers = await AppDataSource.getRepository(User).find({
    where: { role: UserRole.COURIER },
  });

  await pricingMatrixRepo.createQueryBuilder().delete().execute();
  console.log("Cleared existing pricing matrix data!");

  await pricingMatrixRepo.query(
    "ALTER TABLE pricing_matrix AUTO_INCREMENT = 1"
  );
  console.log("Reset pricing matrix sequence!");

  for (const courier of couriers) {
    for (let i = 0; i < wilayas.length; i++) {
      for (let j = 0; j < wilayas.length; j++) {
        const sourceWilaya = wilayas[i];
        const destinationWilaya = wilayas[j];
        const priceOptions = [1000, 900, 800, 700, 600, 500];
        const price =
          priceOptions[Math.floor(Math.random() * priceOptions.length)];
        const duration = Math.floor(Math.random() * (5 - 3 + 1)) + 3; // Days
        const matrix = pricingMatrixRepo.create({
          courier,
          sourceWilaya,
          destinationWilaya,
          price,
          duration,
        });
        await pricingMatrixRepo.save(matrix);
      }
    }
  }
  console.log("Seeded 58x58 pricing matrices for each courier!");
  process.exit(0);
}

seedPricingMatrix().catch((error) => {
  console.error("Error seeding pricing matrix:", error);
  process.exit(1);
});
