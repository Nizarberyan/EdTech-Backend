import { Router } from "express";
import { AuthController } from "../controllers/auth.controller";
import { AuthService } from "../services/auth.service";
import { validate } from "../middlewares/validation.middleware";
import { loginSchema, registerSchema } from "../schemas/auth.schema";

const router = Router();
const authService = new AuthService();
const authController = new AuthController(authService);

router.post("/login", validate(loginSchema), authController.login);
router.post("/register", validate(registerSchema), authController.register);

export default router;