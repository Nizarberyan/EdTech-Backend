import { prisma } from "../lib/prisma";
import type { Class } from "../generated/prisma";

export class ClassService {
    async createClass(data: { name: string; level: string }) {
        return prisma.class.create({
            data: {
                name: data.name,
                level: data.level,
            },
        });
    }

    async getClasses() {
        return prisma.class.findMany({
            include: {
                _count: {
                    select: {
                        students: true,
                        sessions: true
                    }
                }
            }
        });
    }

    async getClassById(id: string) {
        return prisma.class.findUnique({
            where: { id },
            include: {
                students: true,
                sessions: {
                    include: {
                        subject: true
                    },
                    orderBy: {
                        startAt: 'desc'
                    }
                },
                _count: {
                    select: {
                        students: true,
                        sessions: true
                    }
                }
            }
        });
    }
    async updateClass(id: string, data: { name?: string; level?: string }) {
        return prisma.class.update({
            where: { id },
            data: {
                name: data.name,
                level: data.level,
            },
        });
    }

    async deleteClass(id: string) {
        return prisma.class.delete({
            where: { id },
        });
    }
}
