import type { Request, Response } from "express";
import { SubjectService } from "../services/subject.service";
import type { CreateSubjectInput } from "../types/subject.type";

export class SubjectController {
    private subjectService: SubjectService;

    constructor(subjectService?: SubjectService) {
        this.subjectService = subjectService || new SubjectService();
    }

    create = async (req: Request<any, any, CreateSubjectInput>, res: Response) => {
        try {
            const { name } = req.body;
            const subject = await this.subjectService.createSubject(name);
            res.json(subject);
        } catch (error) {
            if (error instanceof Error) {
                res.status(400).json({ error: error.message });
            }
        }
    }

    list = async (req: Request, res: Response) => {
        try {
            const subjects = await this.subjectService.getSubjects();
            res.json(subjects);
        } catch (error) {
            if (error instanceof Error) {
                res.status(500).json({ error: error.message });
            }
        }
    }
    update = async (req: Request, res: Response) => {
        try {
            const { id } = req.params;
            if (!id) throw new Error("ID is required");
            const { name } = req.body;
            const subject = await this.subjectService.updateSubject(id, name);
            res.json(subject);
        } catch (error) {
            if (error instanceof Error) {
                res.status(400).json({ error: error.message });
            }
        }
    }

    delete = async (req: Request, res: Response) => {
        try {
            const { id } = req.params;
            if (!id) throw new Error("ID is required");
            await this.subjectService.deleteSubject(id);
            res.status(204).send();
        } catch (error) {
            if (error instanceof Error) {
                res.status(400).json({ error: error.message });
            }
        }
    }
}
