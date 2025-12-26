import { z } from "zod";
import { createStudentSchema, getStudentsSchema } from "../schemas/student.schema";

export type CreateStudentInput = z.infer<typeof createStudentSchema>["body"];
export type GetStudentsQuery = z.infer<typeof getStudentsSchema>["query"];
