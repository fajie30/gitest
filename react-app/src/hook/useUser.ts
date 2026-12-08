import { useEffect, useState } from "react";
import type { User, State } from "../types/user-type";
export const useUser = () => {
  const [state, setState] = useState<State>({ status: "loading" });

  const dataRetrieve = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
      );
      if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      const users: User[] = await response.json();
      setState({ status: "success", users });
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
