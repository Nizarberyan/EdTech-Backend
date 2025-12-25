import { Prisma } from "../generated/prisma/client";
import { prisma } from "../lib/prisma";

export class UserService {
    async createUser(user: Prisma.UserCreateInput) {
        const existingUser = await prisma.user.findUnique({
            where: {
                email: user.email,
            },
        });
        if (existingUser) {
            throw new Error("User already exists");
        }
        const hashedPassword = await Bun.password.hash(user.password);
        return prisma.user.create({
            data: {
                ...user,
                password: hashedPassword,
            },
        });
    }
    
}
