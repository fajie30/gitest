export type User = {
  id: number;
  name: string;
  email: string;
};
export type State =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; users: User[] };
