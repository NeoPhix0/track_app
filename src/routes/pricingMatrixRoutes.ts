import { Router } from "express";
import { PricingMatrixController } from "../controllers/pricingMatrixController";

const router = Router();
const controller = new PricingMatrixController();

router.post("/create", controller.createMatrix);
router.put("/:id", controller.updateMatrix);

export default router;
