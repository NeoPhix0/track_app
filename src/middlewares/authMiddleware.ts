import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

// Define payload type of token
interface JwtPayload {
    id: number;
    email?: string;
    role?: string;
};

declare module 'express-serve-static-core' {
    interface Request {
        user?: JwtPayload;
    }
};

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers['authorization'];
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Authentication required' });
    }

    const token = authHeader.split(' ')[1];
    
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as JwtPayload;

        req.user = decoded;

        next();
    } catch (error) {
        return res.status(401).json({ message: 'Invalid or expired token', error });
    }
};