import { Request, Response, NextFunction } from 'express';

export const roleMiddleware = (...allowedRoles: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const user = req.user;

        if (!user || !user.role) {
            return res.status(403).json({ message: 'Access denied: No role provided' });
        }

        if (!allowedRoles.includes(user.role)) {
            return res.status(403).json({ message: 'Access denied: Insufficient role' });
        }

        next();
    };
};
