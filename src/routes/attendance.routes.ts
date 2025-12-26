import { Router } from "express";
import { AttendanceController } from "../controllers/attendance.controller";
import { validate } from "../middlewares/validation.middleware";
import { authenticate } from "../middlewares/auth.middleware";
import { markAttendanceSchema } from "../schemas/attendance.schema";

const router = Router();
const attendanceController = new AttendanceController();

router.use(authenticate);

router.post("/", validate(markAttendanceSchema), attendanceController.mark);
router.get("/session/:sessionId", attendanceController.getBySession);

export default router;
