import { Router, Request, Response, NextFunction } from 'express';
import { register, login } from '../controllers/authController';
import { registerValidator, loginValidator } from '../validators/authValidator';
import { validationResult } from 'express-validator';

const router = Router();

router.post('/register',registerValidator, (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
}, register);

router.post('/login', loginValidator, (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
}, login);

export default router;
