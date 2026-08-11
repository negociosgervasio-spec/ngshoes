import { NextFunction, Request, Response } from "express";
import { body, validationResult } from "express-validator";


export const emailValidation = [
    body("email").isEmail().withMessage("Insira um e-mail válido!"),
    (req: Request, res: Response, next: NextFunction) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        next();
    }
];