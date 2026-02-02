// Types
import { UserApiSchema } from "./user.schema";

import type { User } from "../types/user.types";

export const fetchRandomUser = async (signal?: AbortSignal) => {
  const res = await fetch("https://randomuser.me/api/", {
    signal,
  });
  if (!res.ok) {
    throw new Error("Error fetching random user");
  }
  const json = await res.json();
  const parsed = UserApiSchema.parse(json);
  const users: User[] = parsed.results.map((u) => {
    return {
      id: u.id.value,
      fullName: `${u.name.first} ${u.name.last}`,
      email: u.email,
      picture: u.picture.thumbnail,
    };
  });
  return users;
};
