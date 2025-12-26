import { prisma } from "../lib/prisma";
import type { AttendanceStatus } from "../generated/prisma";

interface AttendanceRecord {
    studentId: string;
    status: AttendanceStatus;
    remarks?: string;
}

export class AttendanceService {
    async markAttendance(sessionId: string, records: AttendanceRecord[]) {
        // Validate session exists
        const session = await prisma.session.findUnique({
            where: { id: sessionId },
        });

        if (!session) {
            throw new Error("Session not found");
        }

        // Use transaction to ensure all or nothing
        return prisma.$transaction(
            records.map((record) =>
                prisma.attendance.upsert({
                    where: {
                        sessionId_studentId: {
                            sessionId,
                            studentId: record.studentId,
                        }
                    },
                    update: {
                        status: record.status,
                        remarks: record.remarks,
                    },
                    create: {
                        sessionId,
                        studentId: record.studentId,
                        status: record.status,
                        remarks: record.remarks,
                    },
                })
            )
        );
    }

    async getSessionAttendance(sessionId: string) {
        return prisma.attendance.findMany({
            where: { sessionId },
            include: {
                student: true
            }
        });
    }
}
