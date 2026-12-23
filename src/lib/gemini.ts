// Server-only Gemini client. The API key never reaches the browser.
const MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

export class GeminiError extends Error {}

export async function geminiJson(opts: { system: string; prompt: string; schema: unknown; maxTokens?: number }): Promise<unknown> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new GeminiError("AI is not configured.");

  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
    method: "POST",
    headers: { "content-type": "application/json", "x-goog-api-key": key },
    signal: AbortSignal.timeout(30_000),
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: opts.system }] },
      contents: [{ role: "user", parts: [{ text: opts.prompt }] }],
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: opts.schema,
        maxOutputTokens: opts.maxTokens ?? 2048,
        temperature: 0.6,
      },
    }),
  }).catch(() => null);

  if (!res || !res.ok) throw new GeminiError("The AI service did not respond. Your credit was not charged.");
  const json = (await res.json().catch(() => null)) as { candidates?: { content?: { parts?: { text?: string }[] } }[] } | null;
  const text = json?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new GeminiError("The AI returned an empty answer. Your credit was not charged.");
  try { return JSON.parse(text); } catch { throw new GeminiError("The AI returned an unreadable answer. Your credit was not charged."); }
}
