const FALLBACK_SONGS = [
  { title: "Weightless", artist: "Marconi Union" },
  { title: "Luminous", artist: "Aso" },
  { title: "Night Owl", artist: "Galimatias" },
  { title: "Sunset Lover", artist: "Petit Biscuit" },
  { title: "Aruarian Dance", artist: "Nujabes" },
]

/** Default: Gemini 2.5 Flash-Lite (see https://ai.google.dev/gemini-api/docs/models/gemini-2.5-flash-lite). */
const DEFAULT_GEMINI_MODEL = "gemini-2.5-flash-lite"

function normalizeSongs(raw) {
  if (!Array.isArray(raw)) {
    return []
  }
  return raw
    .map((song) => ({
      title: song?.title?.toString().trim(),
      artist: song?.artist?.toString().trim(),
    }))
    .filter((song) => song.title && song.artist)
    .slice(0, 5)
}

function parseSongsFromModelText(rawText) {
  const cleaned = rawText
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim()

  const tryParseObject = (str) => {
    const parsed = JSON.parse(str)
    if (Array.isArray(parsed)) {
      return normalizeSongs(parsed)
    }
    if (parsed?.songs && Array.isArray(parsed.songs)) {
      return normalizeSongs(parsed.songs)
    }
    throw new Error("Expected a JSON array or an object with a \"songs\" array")
  }

  try {
    return tryParseObject(cleaned)
  } catch {
    const firstBracket = cleaned.indexOf("[")
    const lastBracket = cleaned.lastIndexOf("]")
    if (firstBracket === -1 || lastBracket === -1 || lastBracket < firstBracket) {
      throw new Error("No JSON array found in AI response")
    }
    const jsonSlice = cleaned.slice(firstBracket, lastBracket + 1)
    return normalizeSongs(JSON.parse(jsonSlice))
  }
}

export async function getMoodRecommendations(moodPrompt) {
  const trimmedPrompt = moodPrompt.trim()
  if (!trimmedPrompt) {
    return []
  }

  const geminiApiKey = import.meta.env.VITE_GEMINI_API_KEY
  if (!geminiApiKey) {
    return FALLBACK_SONGS
  }

  const model =
    import.meta.env.VITE_GEMINI_MODEL?.trim() || DEFAULT_GEMINI_MODEL

  const body = {
    contents: [
      {
        role: "user",
        parts: [
          {
            text: `You are a music recommendation engine.
Return ONLY valid JSON: either a JSON array of exactly 5 objects, or one object {"songs":[...]} with exactly 5 items.
Each song is { "title": string, "artist": string }.
No markdown, no explanation.
User context: ${trimmedPrompt}`,
          },
        ],
      },
    ],
    generationConfig: {
      responseMimeType: "application/json",
    },
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model,
  )}:generateContent?key=${encodeURIComponent(geminiApiKey)}`

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  })

  if (!response.ok) {
    const errorPayload = await response.json().catch(() => null)
    const apiMessage =
      errorPayload?.error?.message ??
      errorPayload?.message ??
      `Gemini request failed with status ${response.status}`
    throw new Error(apiMessage)
  }

  const data = await response.json()
  const parts = data?.candidates?.[0]?.content?.parts ?? []
  const text = parts
    .map((part) => part?.text)
    .filter(Boolean)
    .join("\n")
    .trim()

  if (!text) {
    throw new Error("Empty response from Gemini")
  }

  try {
    return parseSongsFromModelText(text)
  } catch (error) {
    throw new Error(`Could not parse Gemini JSON: ${error.message}`)
  }
}
