import { Router } from "express";

import UserController from "../controllers/UserController";
import { loginValidation, signupValidation } from "../middlewares/authValidator";

const router = Router();

router.post("/signup", signupValidation, UserController.signup);
router.post("/login", loginValidation, UserController.login);
router.get("/profile/:id", UserController.profile);

export default router;