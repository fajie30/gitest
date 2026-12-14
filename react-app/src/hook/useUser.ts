import { useEffect, useState } from "react";
import { type User, type State, UserSchema } from "../types/user-type";
export const useUser = () => {
  const [state, setState] = useState<State>({ status: "loading" });

  const dataRetrieve = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
      );
      if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      const users: User[] = await response.json();
      const validateType = UserSchema.array().safeParse(users);
      if (!validateType.success) {
        setState({ status: "error", message: "Invalid data format." });
        return;
      }
      setState({ status: "success", users: validateType.data });
    } catch {
      setState({ status: "error", message: "Could not load users." });
    }
  };

  useEffect(() => {
    async function load() {
      return await dataRetrieve();
    }
    load();
  }, []);
  //retry function
  const retry = () => {
    setState({ status: "loading" });
    dataRetrieve();
  };
  return { state, retry };
};
