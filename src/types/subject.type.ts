import { z } from "zod";
import { createSubjectSchema } from "../schemas/subject.schema";

export type CreateSubjectInput = z.infer<typeof createSubjectSchema>["body"];
