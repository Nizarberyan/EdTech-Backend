import type { Request } from "express";
import type { ParamsDictionary } from "express-serve-static-core";
import type { ParsedQs } from "qs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { loginSchema, registerSchema } from "../schemas/auth.schema";

export interface AuthRequest<P = ParamsDictionary, ResBody = any, ReqBody = any, ReqQuery = ParsedQs> extends Request<P, ResBody, ReqBody, ReqQuery> {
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
