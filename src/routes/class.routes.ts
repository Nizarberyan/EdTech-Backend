import { Router } from "express";
import { ClassController } from "../controllers/class.controller";
import { validate } from "../middlewares/validation.middleware";
import { authenticate } from "../middlewares/auth.middleware";
import { createClassSchema } from "../schemas/class.schema";

const router = Router();
const classController = new ClassController();

router.use(authenticate);

router.post("/", validate(createClassSchema), classController.create);
router.get("/", (req, res) => classController.getAll(req, res));
router.get("/:id", (req, res) => classController.getById(req, res));
router.post("/", (req, res) => classController.create(req, res));
router.delete("/:id", classController.delete);

export default router;
