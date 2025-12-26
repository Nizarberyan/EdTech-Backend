import { Router } from "express";
import { ReportController } from "../controllers/report.controller";
import { authenticate } from "../middlewares/auth.middleware";

const router = Router();
const reportController = new ReportController();

// Only admin should see reports? For now, any authenticated user.
router.use(authenticate);

router.get("/", reportController.getStats);

export default router;
