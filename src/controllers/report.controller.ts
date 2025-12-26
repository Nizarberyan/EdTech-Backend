import type { Request, Response } from "express";
import { ReportService } from "../services/report.service";

export class ReportController {
    private reportService: ReportService;

    constructor(reportService?: ReportService) {
        this.reportService = reportService || new ReportService();
    }

    getStats = async (req: Request, res: Response) => {
        try {
            const stats = await this.reportService.getAttendanceStats();
            res.json(stats);
        } catch (error) {
            if (error instanceof Error) {
                res.status(500).json({ error: error.message });
            }
        }
    }
}
