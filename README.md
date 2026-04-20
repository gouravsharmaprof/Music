# Mood-to-Music MVP (React)

React + Vite project for an AI-driven mood-to-music discovery app.

## Current MVP Scope

- AI prompt interface for user mood/activity text
- Recommendation service layer (**Google Gemini** via Generative Language API + fallback playlist)
- YouTube search service layer (YouTube Data API v3)
- Minimal player using `react-player`

## Setup

1. Install dependencies:
   - `npm install`
2. Create local env file:
   - `cp .env.example .env`
3. Fill API keys in `.env`:
   - `VITE_GEMINI_API_KEY` (from [Google AI Studio](https://aistudio.google.com/apikey))
   - Optional: `VITE_GEMINI_MODEL` — defaults to `gemini-2.5-flash-lite`. Override if you need another model your project has quota for in AI Studio / Cloud Console.
   - `VITE_YOUTUBE_API_KEY`
4. Start app:
   - `npm run dev`

## Next Build Steps

- Move LLM + YouTube calls to a backend API wrapper for key safety
- Add Supabase/Firebase auth + subscription state
- Integrate Razorpay checkout and webhook verification
- Track YouTube quota usage and enforce request limits
