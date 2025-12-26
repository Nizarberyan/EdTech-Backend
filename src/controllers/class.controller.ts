import type { Request, Response } from "express";
import { ClassService } from "../services/class.service";
import type { CreateClassInput } from "../types/class.type";

export class ClassController {
    private classService: ClassService;

    constructor(classService?: ClassService) {
        this.classService = classService || new ClassService();
    }

    create = async (req: Request<any, any, CreateClassInput>, res: Response) => {
        try {
            const result = await this.classService.createClass(req.body);
            res.json(result);
        } catch (error) {
            if (error instanceof Error) {
                res.status(400).json({ error: error.message });
            }
        }
    }

    async getAll(req: Request, res: Response) {
        try {
            const classes = await this.classService.getClasses();
            res.json(classes);
        } catch (error) {
            res.status(500).json({ error: "Failed to fetch classes" });
        }
    }

    async getById(req: Request, res: Response) {
        try {
            const id = req.params.id;
            if (!id) {
                res.status(400).json({ error: "ID is required" });
                return;
            }
            const cls = await this.classService.getClassById(id);
            if (!cls) {
                res.status(404).json({ error: "Class not found" });
                return;
            }
            res.json(cls);
        } catch (error) {
            res.status(500).json({ error: "Failed to fetch class" });
        }
    }
    update = async (req: Request, res: Response) => {
        try {
            const { id } = req.params;
            if (!id) throw new Error("ID is required");
            const result = await this.classService.updateClass(id, req.body);
            res.json(result);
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
            await this.classService.deleteClass(id);
            res.status(204).send();
        } catch (error) {
            if (error instanceof Error) {
                res.status(400).json({ error: error.message });
            }
        }
    }
}
