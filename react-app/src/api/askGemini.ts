import { z } from "zod";

const OkSchema = z.object({ text: z.string() });
const ErrSchema = z.object({ error: z.string() });

export async function askGemini(
  prompt: string,
  options: { json?: boolean } = {},
): Promise<string> {
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt, json: options.json }),
  });

  const data: unknown = await res.json();

  if (!res.ok) {
    const err = ErrSchema.safeParse(data);
    throw new Error(
      err.success ? err.data.error : `Request failed (${res.status})`,
    );
  }

  const ok = OkSchema.safeParse(data);
  if (!ok.success) throw new Error("Unexpected response from server");
  return ok.data.text;
}
