import { z } from "zod";
import { createSessionSchema, getSessionsSchema } from "../schemas/session.schema";

export type CreateSessionInput = z.infer<typeof createSessionSchema>["body"];
export type GetSessionsQuery = z.infer<typeof getSessionsSchema>["query"];
