import type { Request } from "express";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { loginSchema, registerSchema } from "../schemas/auth.schema";

export interface AuthRequest extends Request {
    user?: {
        id: string;
        email: string;
        role: string;
    };
}

export interface JwtUserPayload extends jwt.JwtPayload {
    id: string;
    email: string;
    role: string;
}

export type LoginInput = z.infer<typeof loginSchema>["body"];
export type RegisterInput = z.infer<typeof registerSchema>["body"];
