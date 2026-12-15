// Minimal Gemini proxy. The API key stays here, never in the browser.
// Run: npm run server   (reads .env via Node's --env-file)
import http from "node:http";

const PORT = process.env.PORT ?? 8787;
const KEY = process.env.GEMINI_API_KEY;
const MODEL = "gemini-3.5-flash-lite";

if (!KEY) {
  console.error(
    "Missing GEMINI_API_KEY. Copy .env.example to .env and fill it in.",
  );
  process.exit(1);
}

const server = http.createServer(async (req, res) => {
  if (req.method !== "POST" || req.url !== "/api/chat") {
    res.writeHead(404).end();
    return;
  }

  let body = "";
  for await (const chunk of req) body += chunk;

  let prompt;
  let json = false;
  try {
    const parsed = JSON.parse(body);
    prompt = parsed.prompt;
    json = parsed.json === true;
  } catch {
    /* handled below */
  }
  if (typeof prompt !== "string" || !prompt.trim() || prompt.length > 4000) {
    res.writeHead(400, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        error: "prompt must be a non-empty string (max 4000 chars)",
      }),
    );
    return;
  }

  const upstream = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": KEY },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        // Opt-in JSON mode: Gemini returns raw JSON instead of free text
        ...(json && {
          generationConfig: { responseMimeType: "application/json" },
        }),
      }),
    },
  );
  const data = await upstream.json();

  if (!upstream.ok) {
    res.writeHead(upstream.status, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        error: data?.error?.message ?? "Gemini request failed",
      }),
    );
    return;
  }

  const text =
    data.candidates?.[0]?.content?.parts?.map((p) => p.text).join("") ?? "";
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ text }));
});

server.listen(PORT, () =>
  console.log(`Gemini proxy on http://localhost:${PORT} (model: ${MODEL})`),
);
