import { prisma } from "../lib/prisma";
import type { AttendanceStatus } from "../generated/prisma";

export class ReportService {
    async getAttendanceStats() {
        // Breakdown by Status (How many Present, Absent, etc.)
        const statusCounts = await prisma.attendance.groupBy({
            by: ["status"],
            _count: {
                status: true,
            },
        });

        // Breakdown by Class (Absence rate per class could be calculated, but lets start simple)
        // We can get total students per class and total absences
        // For now, let's just return raw counts of statuses

        // Convert array to object for easier consumption
        const formattedStats = statusCounts.reduce((acc, curr) => {
            acc[curr.status] = curr._count.status;
            return acc;
        }, {} as Record<AttendanceStatus, number>);

        // Fetch total counts
        const [totalStudents, totalClasses, totalSessions, totalSubjects] = await Promise.all([
            prisma.student.count(),
            prisma.class.count(),
            prisma.session.count(),
            prisma.subject.count(),
        ]);

        return {
            overview: formattedStats,
            totalRecords: statusCounts.reduce((sum, curr) => sum + curr._count.status, 0),
            totalStudents,
            totalClasses,
            totalSessions,
            totalSubjects,
        };
    }
}
