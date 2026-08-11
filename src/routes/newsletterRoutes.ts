import express from "express";

import NewsletterController from "../controllers/NewsletterController";
import { emailValidation } from "../middlewares/newsletterValidator";

const newsletterRoutes = express.Router();

newsletterRoutes.post("/signup", emailValidation, NewsletterController.signup);

export default newsletterRoutes;