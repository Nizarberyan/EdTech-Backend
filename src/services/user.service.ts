import { Prisma } from "../generated/prisma/client";
import { prisma } from "../lib/prisma";
import bcrypt from "bcryptjs";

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
        const hashedPassword = await bcrypt.hash(user.password, 10);
        return prisma.user.create({
            data: {
                ...user,
                password: hashedPassword,
            },
        });
    }
}
