import { Router } from "express";
import { StudentController } from "../controllers/student.controller";
import { validate } from "../middlewares/validation.middleware";
import { authenticate } from "../middlewares/auth.middleware";
import { createStudentSchema } from "../schemas/student.schema";

const router = Router();
const studentController = new StudentController();

router.use(authenticate);

router.post("/", validate(createStudentSchema), studentController.create);
router.get("/", studentController.list);
router.put("/:id", studentController.update);
router.delete("/:id", studentController.delete);

export default router;
