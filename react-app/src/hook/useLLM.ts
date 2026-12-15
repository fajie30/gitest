// src/hook/useLLM.ts
import { useState } from "react";
import { askGemini } from "../api/askGemini";

export const useLLM = () => {
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const ask = async (prompt: string, options?: { json?: boolean }) => {
    if (!prompt.trim() || loading) return;
    setLoading(true);
    setError(null);
    try {
      setAnswer(await askGemini(prompt, options));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return { answer, loading, error, ask };
};
