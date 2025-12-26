import { z } from "zod";
import { createClassSchema } from "../schemas/class.schema";

export type CreateClassInput = z.infer<typeof createClassSchema>["body"];
