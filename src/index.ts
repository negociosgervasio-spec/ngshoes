
import mongoose from "mongoose";
import express from "express";
import cors from "cors";

import router from "./routes/userRoutes";

import newsletterRoutes from "./routes/newsletterRoutes";

import { configDotenv } from "dotenv";
configDotenv();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/users", router);
app.use("/newsletter", newsletterRoutes);

const MONGO_URI = process.env.MONGO_URI || "";
const PORT = process.env.PORT || 3000;

mongoose.connect(MONGO_URI).then(() => console.log("Conectado com Mongo DB."));

app.listen(PORT, () => console.log("Servidor rodando na porta:", PORT));