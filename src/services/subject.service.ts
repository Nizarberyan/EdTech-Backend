import { prisma } from "../lib/prisma";

export class SubjectService {
    async createSubject(name: string) {
        return prisma.subject.create({
            data: {
                name,
            },
        });
    }

    async getSubjects() {
        // Only return id and name
        return prisma.subject.findMany();
    }
    async updateSubject(id: string, name: string) {
        return prisma.subject.update({
            where: { id },
            data: { name },
        });
    }

    async deleteSubject(id: string) {
        return prisma.subject.delete({
            where: { id },
        });
    }
}
