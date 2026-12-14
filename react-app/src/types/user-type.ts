import { z } from "zod";

export const UserSchema = z.object({
  id: z.number(),
  name: z.string().max(100),
  email: z.string().email(),
});

export type User = z.infer<typeof UserSchema>; // type made from the schema

export type State =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; users: User[] };
