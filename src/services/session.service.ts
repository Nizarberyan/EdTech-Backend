import { prisma } from "../lib/prisma";
import type { Session } from "../generated/prisma";

export class SessionService {
    async createSession(data: { startAt: Date; endAt: Date; classId: string; subjectId: string; teacherId: string }) {
        // Validate class and subject exist
        const classExists = await prisma.class.findUnique({ where: { id: data.classId } });
        if (!classExists) throw new Error("Class not found");

        const subjectExists = await prisma.subject.findUnique({ where: { id: data.subjectId } });
        if (!subjectExists) throw new Error("Subject not found");

        return prisma.session.create({
            data: {
                startAt: data.startAt,
                endAt: data.endAt,
                classId: data.classId,
                subjectId: data.subjectId,
                teacherId: data.teacherId, // From auth user
            },
        });
    }

    async getSessions(teacherId?: string) {
        if (teacherId) {
            return prisma.session.findMany({
                where: { teacherId },
                include: {
                    class: true,
                    subject: true,
                }
            });
        }
        // Admin might see all? Or restrict?
        return prisma.session.findMany({
            include: {
                class: true,
                subject: true,
                teacher: {
                    select: { name: true, email: true }
                }
            }
        });
    }

    async getSessionById(id: string) {
        return prisma.session.findUnique({
            where: { id },
            include: {
                class: {
                    include: {
                        students: true
                    }
                },
                subject: true,
                teacher: {
                    select: { name: true, email: true }
                }
            }
        });
    }
    async updateSession(id: string, data: { startAt?: Date; endAt?: Date; classId?: string; subjectId?: string }) {
        if (data.classId) {
            const classExists = await prisma.class.findUnique({ where: { id: data.classId } });
            if (!classExists) throw new Error("Class not found");
        }
        if (data.subjectId) {
            const subjectExists = await prisma.subject.findUnique({ where: { id: data.subjectId } });
            if (!subjectExists) throw new Error("Subject not found");
        }

        return prisma.session.update({
            where: { id },
            data: {
                startAt: data.startAt,
                endAt: data.endAt,
                classId: data.classId,
                subjectId: data.subjectId,
            },
        });
    }

    async deleteSession(id: string) {
        return prisma.session.delete({
            where: { id },
        });
    }
}
