import { z } from "zod";

export const createClassSchema = z.object({
    body: z.object({
        name: z.string().min(1, "Name is required"),
        level: z.string().min(1, "Level is required"),
    }),
});
