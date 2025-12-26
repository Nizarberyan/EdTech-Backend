import { Router } from "express";
import { SubjectController } from "../controllers/subject.controller";
import { validate } from "../middlewares/validation.middleware";
import { authenticate } from "../middlewares/auth.middleware";
import { createSubjectSchema } from "../schemas/subject.schema";

const router = Router();
const subjectController = new SubjectController();

router.use(authenticate);

router.post("/", validate(createSubjectSchema), subjectController.create);
router.get("/", subjectController.list);
router.put("/:id", subjectController.update);
router.delete("/:id", subjectController.delete);

export default router;
