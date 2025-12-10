//we make this to validate env variables.
import {z, ZodError} from "zod"
const portSchema=z.coerce.number().min(1).max(6500).default(3000);
export const PORT=portSchema.parse(process.env.pro);
