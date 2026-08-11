import { NextFunction, Request, Response } from "express";
import { body, validationResult } from "express-validator";

export const signupValidation = [
    body("name").notEmpty().withMessage("Preencha seu nome."),
    body("email").isEmail().withMessage("Por favor, insira um e-mail válido."),
    body("password").isLength({ min: 8 }).withMessage("A senha deve ter pelo menos 8 caracteres."),

    (req: Request, res: Response, next: NextFunction) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    }
];

export const loginValidation = [
    body("email").isEmail().withMessage("Por favor, insira um e-mail válido."),
    body("password").isLength({ min: 8 }).withMessage("A senha deve ter pelo menos 8 caracteres."),

    (req: Request, res: Response, next: NextFunction) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    }
];

