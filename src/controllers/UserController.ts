import { Request, Response } from "express";
import { genSaltSync, hashSync, compareSync } from "bcrypt-ts";
import jwt from "jsonwebtoken";

import User from "../models/User";

import { configDotenv } from "dotenv";

configDotenv();

export default class UserController {

    static async signup(req: Request, res: Response) {

        try {
            const { name, email, password } = req.body;
            const userExists = await User.findOne({ email });
            if (userExists) {
                return res.status(400).json({ msg: "Este e-mail já está em uso." });
            }

            const salt = genSaltSync(10);
            const hash = hashSync(password, salt);

            const user = new User({ name, email, password: hash });
            await user.save();

            res.status(201).json({ msg: "Cadastro efetuado com sucesso.", user });

        } catch (error) {
            res.status(500).json({ msg: "Ocorreu um erro interno." });
        }
    }

    static async login(req: Request, res: Response) {
        try {
            const { email, password } = req.body;
            const user = await User.findOne({ email });
            if (!user) {
                return res.status(400).json({ msg: "E-mail não cadastrado." });
            }

            const match = compareSync(password, user.password);
            if (!match) {
                return res.status(400).json({ msg: "Verifique sua senha e tente novamente" });
            }

            const token = jwt.sign({
                _id: user._id,
                name: user.name,
                email: user.email,

            }, process.env.SECRET_KEY || "meusegredosupersecreto");

            const safeUser = {
                id: user._id,
                name: user.name,
                email: user.email
            }

            res.status(200).json({ msg: "Login efetuado com sucesso.", token, user: safeUser });

        } catch (error) {
            res.status(500).json({ msg: "Ocorreu um erro interno." });
            console.error(error);
        }
    }

    static async profile(req: Request, res: Response) {
        try {
            const { id } = req.params;

            const authHeader = req.headers.authorization;
            const token = authHeader && authHeader.split(" ")[1];

            if (!token) {
                return res.status(401).json({ msg: "Acesso negado!" });
            }

            // Verifica o token
            const decoded = jwt.verify(token, process.env.SECRET_KEY || "meusegredosupersecreto");

            // Busca o usuário pelo ID
            const user = await User.findById(id).select("-password");
            if (!user) {
                return res.status(404).json({ msg: "Usuário não encontrado." });
            }

            res.status(200).json(user);
        } catch (error) {
            res.status(500).json({ msg: "Ocorreu um erro interno.", error });
        }
    }

}