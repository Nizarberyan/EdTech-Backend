import { Router } from "express";
import { UserController } from "../controllers/user.controller";
import { UserService } from "../services/user.service";
import { validate } from "../middlewares/validation.middleware";
import { createUserSchema } from "../schemas/user.schema";

const router = Router();
const userService = new UserService();

const userController = new UserController(userService);

router.post("/", validate(createUserSchema), userController.createUser);

export default router;
