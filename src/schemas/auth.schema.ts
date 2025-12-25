import { z } from "zod";

export const loginSchema = z.object({
    body: z.object({
        email: z.email({ message: "Invalid email" }),
        password: z.string().min(6, { message: "Password must be at least 6 characters long" }),
    }),
});

export const registerSchema = z.object({
    body: z.object({
        name: z.string().min(3, { message: "Name must be at least 3 characters long" }),
        email: z.email({ message: "Invalid email" }),
        password: z.string().min(6, { message: "Password must be at least 6 characters long" }),
    }),
});