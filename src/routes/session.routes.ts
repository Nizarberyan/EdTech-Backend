import { Router } from "express";
import { SessionController } from "../controllers/session.controller";
import { validate } from "../middlewares/validation.middleware";
import { authenticate } from "../middlewares/auth.middleware";
import { createSessionSchema } from "../schemas/session.schema";

const router = Router();
const sessionController = new SessionController();

router.use(authenticate);

router.post("/", validate(createSessionSchema), sessionController.create);
router.get("/", sessionController.list);
router.get("/:id", sessionController.getById);
router.put("/:id", sessionController.update);
router.delete("/:id", sessionController.delete);

export default router;
