// Modules
import { z } from "zod";

export const DogSchema = z.object({
  message: z.string(),
  status: z.string(),
});

export type DogApiResponse = z.infer<typeof DogSchema>;
