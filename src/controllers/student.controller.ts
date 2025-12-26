import type { Request, Response } from "express";
import { StudentService } from "../services/student.service";
import type { CreateStudentInput, GetStudentsQuery } from "../types/student.type";

export class StudentController {
    private studentService: StudentService;

    constructor(studentService?: StudentService) {
        this.studentService = studentService || new StudentService();
    }

    create = async (req: Request<any, any, CreateStudentInput>, res: Response) => {
        try {
            const student = await this.studentService.createStudent(req.body);
            res.json(student);
        } catch (error) {
            if (error instanceof Error) {
                res.status(400).json({ error: error.message });
            }
        }
    }

    list = async (req: Request<any, any, any, GetStudentsQuery>, res: Response) => {
        try {
            const { classId } = req.query;
            const students = await this.studentService.getStudents(classId as string);
            res.json(students);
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
            const student = await this.studentService.updateStudent(id, req.body);
            res.json(student);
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
            await this.studentService.deleteStudent(id);
            res.status(204).send();
        } catch (error) {
            if (error instanceof Error) {
                res.status(400).json({ error: error.message });
            }
        }
    }
}
