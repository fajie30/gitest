import { useState } from "react";
import { useLLM } from "../hook/useLLM";

export function Ask() {
  const [prompt, setPrompt] = useState("");
  const { answer, loading, error, ask } = useLLM();

  return (
    <div>
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        maxLength={4000}
      />
      <button onClick={() => ask(prompt)} disabled={loading || !prompt.trim()}>
        {loading ? "Thinking..." : "Ask"}
      </button>
      {error && <p role="alert">{error}</p>}
      {answer && <p>{answer}</p>}
    </div>
  );
}
