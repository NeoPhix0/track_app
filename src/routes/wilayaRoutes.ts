import { Router } from "express";
import { WilayaController } from "../controllers/wilayaController";

const router = Router();
const wilayaController = new WilayaController();

router.get("/", wilayaController.getAll.bind(wilayaController));
router.get("/:id", wilayaController.getById.bind(wilayaController));

export default router;
