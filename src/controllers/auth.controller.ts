import type { Request, Response } from "express";
import { AuthService } from "../services/auth.service";
import type { LoginInput, RegisterInput } from "../types/auth.type";

export class AuthController {
    private authService: AuthService;

    constructor(authService?: AuthService) {
        this.authService = authService || new AuthService();
    }

    login = async (req: Request<any, any, LoginInput>, res: Response) => {
        try {
            const { email, password } = req.body;
            const result = await this.authService.login(email, password);
            res.json(result);
        } catch (error) {
            if (error instanceof Error) {
                res.status(401).json({ error: error.message });
            }
        }
    }
    register = async (req: Request, res: Response) => {
        try {
            const { name, email, password } = req.body as RegisterInput;
            const result = await this.authService.register(name, email, password);
            res.json(result);
        } catch (error) {
            if (error instanceof Error) {
                res.status(401).json({ error: error.message });
            }
        }
    }
}