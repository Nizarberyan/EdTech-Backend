import { z } from "zod";

export const attendanceStatusEnum = z.enum(["PRESENT", "ABSENT", "LATE", "EXCUSED"]);

export const markAttendanceSchema = z.object({
    body: z.object({
        sessionId: z.uuid("Invalid Session ID"),
        records: z.array(
            z.object({
                studentId: z.uuid("Invalid Student ID"),
                status: attendanceStatusEnum,
                remarks: z.string().optional(),
            })
        ).min(1, "At least one attendance record is required"),
    }),
});

export const getAttendanceSchema = z.object({
    params: z.object({
        sessionId: z.uuid("Invalid Session ID"),
    }),
});
