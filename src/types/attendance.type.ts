import { z } from "zod";
import { markAttendanceSchema, getAttendanceSchema } from "../schemas/attendance.schema";

export type MarkAttendanceInput = z.infer<typeof markAttendanceSchema>["body"];
export type GetAttendanceQuery = z.infer<typeof getAttendanceSchema>["params"];
