import { BookSchema } from "./books.schema";

export const getBooksData = async (signal: AbortSignal) => {
  const res = await fetch("https://fakerapi.it/api/v2/books?_quantity=1", {
    signal,
  });

  if (!res.ok) throw new Error("Error fetching book from API");
  const json = await res.json();
  const parsed = BookSchema.parse(json);
  return parsed.data;
};
