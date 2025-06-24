import { Router, Request, Response, NextFunction } from "express";
import { UserController } from "../controllers/userController";
import { registerValidator, loginValidator } from "../validators/authValidator";
import { validationResult } from "express-validator";
import { authMiddleware } from "../middlewares/authMiddleware";

const router: Router = Router();
const userController = new UserController();

router.post(
  "/register",
  registerValidator,
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
  userController.register
);

router.post(
  "/login",
  loginValidator,
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
  userController.login
);

router.get("/profile", authMiddleware, userController.getUserProfile);

// router.patch("/courier/location", userController.updateCourierLocation);

export default router;
