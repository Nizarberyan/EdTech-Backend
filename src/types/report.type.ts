import type { AttendanceStatus } from "../generated/prisma";

export interface AttendanceStats {
    overview: Record<AttendanceStatus, number>;
    totalRecords: number;
    totalStudents: number;
    totalClasses: number;
    totalSessions: number;
    totalSubjects: number;
}
