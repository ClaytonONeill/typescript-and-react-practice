// Schema
import { DogSchema } from "./dogs.schema";

export const fetchDogData = async (signal: AbortSignal) => {
  const res = await fetch("https://dog.ceo/api/breeds/image/random", {
    signal,
  });
  if (!res.ok) throw new Error("Could not fetch dog data");
  const json = await res.json();
  const parsed = DogSchema.parse(json);
  return parsed;
};
