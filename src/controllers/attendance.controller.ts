import type { Request, Response } from "express";
import { AttendanceService } from "../services/attendance.service";
import type { MarkAttendanceInput, GetAttendanceQuery } from "../types/attendance.type";

export class AttendanceController {
    private attendanceService: AttendanceService;

    constructor(attendanceService?: AttendanceService) {
        this.attendanceService = attendanceService || new AttendanceService();
    }

    mark = async (req: Request<any, any, MarkAttendanceInput>, res: Response) => {
        try {
            const { sessionId, records } = req.body;
            const result = await this.attendanceService.markAttendance(sessionId, records);
            res.json({ message: "Attendance marked successfully", count: result.length });
        } catch (error) {
            if (error instanceof Error) {
                res.status(400).json({ error: error.message });
            }
        }
    }

    getBySession = async (req: Request<GetAttendanceQuery>, res: Response) => {
        try {
            const { sessionId } = req.params;
            if (!sessionId) {
                return res.status(400).json({ error: "Session ID is required" });
            }
            const attendance = await this.attendanceService.getSessionAttendance(sessionId);
            res.json(attendance);
        } catch (error) {
            if (error instanceof Error) {
                res.status(500).json({ error: error.message });
            }
        }
    }
}
