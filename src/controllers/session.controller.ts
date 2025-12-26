import type { Response } from "express";
import { SessionService } from "../services/session.service";
import type { AuthRequest } from "../types/auth.type";
import type { CreateSessionInput, GetSessionsQuery } from "../types/session.type";
import type { Session } from "../generated/prisma";

export class SessionController {
    private sessionService: SessionService;

    constructor(sessionService?: SessionService) {
        this.sessionService = sessionService || new SessionService();
    }

    create = async (req: AuthRequest<{}, Session, CreateSessionInput>, res: Response) => {
        try {
            if (!req.user || !req.user.id) {
                return res.status(401).json({ error: "Unauthorized" });
            }
            const { startAt, endAt, classId, subjectId } = req.body;
            const session = await this.sessionService.createSession({
                startAt,
                endAt,
                classId,
                subjectId,
                teacherId: req.user.id
            });
            res.json(session);
        } catch (error) {
            if (error instanceof Error) {
                res.status(400).json({ error: error.message });
            }
        }
    }

    list = async (req: AuthRequest<{}, Session[], {}, GetSessionsQuery>, res: Response) => {
        try {
            const { teacherId } = req.query;
            const sessions = await this.sessionService.getSessions(teacherId as string);
            res.json(sessions);
        } catch (error) {
            if (error instanceof Error) {
                res.status(500).json({ error: error.message });
            }
        }
    }

    getById = async (req: AuthRequest<{ id: string }>, res: Response) => {
        try {
            const { id } = req.params;
            if (!id) throw new Error("ID is required");
            const session = await this.sessionService.getSessionById(id);
            if (!session) {
                return res.status(404).json({ error: "Session not found" });
            }
            res.json(session);
        } catch (error) {
            if (error instanceof Error) {
                res.status(500).json({ error: error.message });
            }
        }
    }
    update = async (req: AuthRequest<{ id: string }>, res: Response) => {
        try {
            const { id } = req.params;
            if (!id) throw new Error("ID is required");
            const result = await this.sessionService.updateSession(id, req.body);
            res.json(result);
        } catch (error) {
            if (error instanceof Error) {
                res.status(400).json({ error: error.message });
            }
        }
    }

    delete = async (req: AuthRequest<{ id: string }>, res: Response) => {
        try {
            const { id } = req.params;
            if (!id) throw new Error("ID is required");
            await this.sessionService.deleteSession(id);
            res.status(204).send();
        } catch (error) {
            if (error instanceof Error) {
                res.status(400).json({ error: error.message });
            }
        }
    }
}
