import { z } from "zod";

export const BookSchema = z.object({
  status: z.string(),
  code: z.number(),
  locale: z.string(),
  seed: z.string().nullable(),
  total: z.number(),
  data: z.array(
    z.object({
      id: z.number(),
      title: z.string(),
      author: z.string(),
      genre: z.string(),
      description: z.string(),
      isbn: z.string(),
      image: z.string(),
      published: z.string(),
      publisher: z.string(),
    }),
  ),
});

type BookApiResponse = z.infer<typeof BookSchema>;
export type BookData = BookApiResponse["data"][number];
