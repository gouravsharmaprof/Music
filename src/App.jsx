import { useMemo, useState } from "react"
import { MoodPromptForm } from "./components/MoodPromptForm"
import { MinimalPlayer } from "./components/MinimalPlayer"
import { PlaylistPanel } from "./components/PlaylistPanel"
import { getMoodRecommendations } from "./services/recommendationService"
import { resolvePlaylistWithYoutube } from "./services/youtubeService"

function App() {
  const [moodPrompt, setMoodPrompt] = useState("")
  const [playlist, setPlaylist] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(0.5)
  const [error, setError] = useState("")

  const currentTrack = useMemo(() => playlist[currentIndex] ?? null, [playlist, currentIndex])

  const handleGeneratePlaylist = async (event) => {
    event.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      const recommendations = await getMoodRecommendations(moodPrompt)
      const resolvedPlaylist = await resolvePlaylistWithYoutube(recommendations)
      setPlaylist(resolvedPlaylist)
      setCurrentIndex(0)
      setIsPlaying(true)
    } catch (requestError) {
      setError(requestError.message ?? "Could not generate playlist")
    } finally {
      setIsLoading(false)
    }
  }

  const handleSkip = () => {
    if (!playlist.length) {
      return
    }
    setCurrentIndex((index) => (index + 1) % playlist.length)
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto grid max-w-5xl gap-5 px-4 py-8 md:grid-cols-2">
        <section className="space-y-4 md:col-span-2">
          <p className="inline-flex rounded-full border border-indigo-400/40 bg-indigo-400/10 px-3 py-1 text-xs font-medium text-indigo-300">
            AI-Driven Mood-to-Music Discovery MVP
          </p>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
            Describe your vibe, get a curated YouTube playlist
          </h1>
        </section>

        <MoodPromptForm
          value={moodPrompt}
          onChange={setMoodPrompt}
          onSubmit={handleGeneratePlaylist}
          isLoading={isLoading}
        />

        <PlaylistPanel playlist={playlist} currentIndex={currentIndex} onSelect={setCurrentIndex} />

        <MinimalPlayer
          currentTrack={currentTrack}
          isPlaying={isPlaying}
          onPlayPause={() => setIsPlaying((value) => !value)}
          onSkip={handleSkip}
          volume={volume}
          onVolumeChange={setVolume}
        />

        {error ? (
          <p className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-sm text-rose-300 md:col-span-2">
            {error}
          </p>
        ) : null}
      </div>
    </main>
  )
}

export default App
