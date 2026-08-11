import { Request, Response } from "express";
import Newsletter from "../models/Newsletter";


export default class NewsletterController {

    static async signup(req: Request, res: Response) {

        try {
            const { email } = req.body;

            const emailExists = await Newsletter.findOne({ email });
            if (emailExists) {
                return res.status(400).json({ msg: "Este e-mail já está em uso." });
            }

            const newsletter = new Newsletter({email});
            await newsletter.save();

            res.status(201).json({ msg: "E-mail cadastrado com sucesso." });
        } catch (error) {
            res.status(500).json({ msg: "Erro interno do servidor!" });
        }
    }
}