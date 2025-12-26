import { z } from "zod";

export const createStudentSchema = z.object({
    body: z.object({
        firstName: z.string().min(1, "First name is required"),
        lastName: z.string().min(1, "Last name is required"),
        parentEmail: z.email("Invalid email").optional(),
        classId: z.uuid("Invalid Class ID"),
    }),
});

export const getStudentsSchema = z.object({
    query: z.object({
        classId: z.uuid("Invalid Class ID").optional(),
    }),
});
