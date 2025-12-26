import { z } from "zod";

export const createSessionSchema = z.object({
    body: z.object({
        startAt: z.coerce.date(),
        endAt: z.coerce.date(),
        classId: z.uuid("Invalid Class ID"),
        subjectId: z.uuid("Invalid Subject ID"),
    }),
});

export const getSessionsSchema = z.object({
    query: z.object({
        teacherId: z.uuid().optional(),
    }),
});
