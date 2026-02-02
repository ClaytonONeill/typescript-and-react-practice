import { z } from "zod";

export const UserApiSchema = z.object({
  info: z.object({
    seed: z.string(),
    page: z.number(),
    results: z.number(),
    version: z.string(),
  }),
  results: z.array(
    z.object({
      id: z.object({
        value: z.string().nullable(),
      }),
      name: z.object({
        first: z.string(),
        last: z.string(),
      }),
      email: z.string(),
      picture: z.object({
        thumbnail: z.string(),
      }),
    }),
  ),
});

export type UserApiResponse = z.infer<typeof UserApiSchema>;
export type UserApiUser = UserApiResponse["results"][number];
