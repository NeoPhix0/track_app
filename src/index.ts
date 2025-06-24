import express from "express";
import cors from "cors";
import "dotenv/config";
import { AppDataSource } from "./db";
import userRoutes from "./routes/userRoutes";
import orderRoutes from "./routes/orderRoutes";
import wilayaRoutes from "./routes/wilayaRoutes";
import pricingMatrixRoutes from "./routes/pricingMatrixRoutes";

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:4000",
  })
);

app.use("/api/user", userRoutes);
app.use("/api/order", orderRoutes);
app.use("/api/wilaya", wilayaRoutes);
app.use("/api/pricing-matrix", pricingMatrixRoutes);

AppDataSource.initialize()
  .then(() => {
    console.log("Database connected successfully");
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Error during Data Source initialization: ", error);
    process.exit(1);
  });
