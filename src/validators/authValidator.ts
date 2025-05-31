import { body } from 'express-validator';

export const registerValidator = [
    body('email')
        .isEmail().withMessage('Invalid email format')
        .normalizeEmail(),
    
    body('firstName')
        .isString().withMessage('First name must be a string')
        .notEmpty().withMessage('First name is required'),
    
    body('lastName')
        .isString().withMessage('Last name must be a string')
        .notEmpty().withMessage('Last name is required'),

    body('password')
        .isString().withMessage('Password must be a string')
        .isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),

    body('role')
        .isIn(['Courier', 'Merchant']).withMessage('Role must be either Courier or Merchant'),
];

export const loginValidator = [
    body('email')
        .isEmail().withMessage('Invalid email format')
        .normalizeEmail(),
    
    body('password')
        .isString().withMessage('Password must be a string')
        .notEmpty().withMessage('Password is required'),
];