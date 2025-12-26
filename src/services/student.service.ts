import { prisma } from "../lib/prisma";
import type { Student } from "../generated/prisma";

export class StudentService {
    async createStudent(data: { firstName: string; lastName: string; parentEmail?: string; classId: string }) {
        // Validate class exists
        const classExists = await prisma.class.findUnique({
            where: { id: data.classId },
        });
        if (!classExists) {
            throw new Error("Class not found");
        }

        return prisma.student.create({
            data: {
                firstName: data.firstName,
                lastName: data.lastName,
                parentEmail: data.parentEmail,
                classId: data.classId,
            },
        });
    }

    async getStudents(classId?: string) {
        if (classId) {
            return prisma.student.findMany({
                where: {
                    classId
                },
                include: {
                    class: true
                }
            });
        }
        return prisma.student.findMany({
            include: {
                class: true
            }
        });
    }
    async updateStudent(id: string, data: { firstName?: string; lastName?: string; parentEmail?: string; classId?: string }) {
        if (data.classId) {
            const classExists = await prisma.class.findUnique({
                where: { id: data.classId },
            });
            if (!classExists) {
                throw new Error("Class not found");
            }
        }

        return prisma.student.update({
            where: { id },
            data: {
                firstName: data.firstName,
                lastName: data.lastName,
                parentEmail: data.parentEmail,
                classId: data.classId,
            },
        });
    }

    async deleteStudent(id: string) {
        return prisma.student.delete({
            where: { id },
        });
    }
}
