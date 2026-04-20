import ReactPlayer from "react-player"
import { Pause, Play, SkipForward, Volume2 } from "lucide-react"

export function MinimalPlayer({
  currentTrack,
  isPlaying,
  onPlayPause,
  onSkip,
  volume,
  onVolumeChange,
}) {
  const hasUrl = Boolean(currentTrack?.url)

  return (
    <section className="relative min-h-[280px] overflow-hidden rounded-2xl border border-slate-700 bg-slate-950 shadow-lg md:min-h-[320px]">
      {/* Background video */}
      {hasUrl ? (
        <div className="absolute inset-0 z-0">
          <ReactPlayer
            key={currentTrack?.videoId || currentTrack?.url || "none"}
            src={currentTrack.url}
            playing={isPlaying}
            controls={false}
            width="100%"
            height="100%"
            className="absolute inset-0 [&>div]:h-full [&>div]:w-full [&_iframe]:absolute [&_iframe]:inset-0 [&_iframe]:h-full [&_iframe]:w-full [&_iframe]:border-0"
            style={{ position: "absolute", top: 0, left: 0 }}
            volume={volume}
            config={{
              youtube: {
                playerVars: { modestbranding: 1 },
              },
            }}
            onError={(e) => {
              console.error("Player error", e)
            }}
          />
        </div>
      ) : (
        <div
          className="absolute inset-0 z-0 bg-gradient-to-br from-slate-900 via-slate-950 to-black"
          aria-hidden
        />
      )}

      {/* Dark overlay — between video and UI */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-black/90 via-black/65 to-black/35"
        aria-hidden
      />

      {/* Foreground */}
      <div className="relative z-10 flex h-full min-h-[280px] flex-col justify-between p-5 md:min-h-[320px]">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-white drop-shadow-md">
            Minimal Player
          </h2>
          <p className="mt-1 text-sm text-slate-100/95 drop-shadow-md">
            {currentTrack
              ? `${currentTrack.title} — ${currentTrack.artist}`
              : "Pick a track to start"}
          </p>
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
          <button
            type="button"
            onClick={onPlayPause}
            disabled={!currentTrack}
            className="rounded-xl bg-indigo-500 p-2.5 text-white shadow-lg ring-1 ring-white/10 transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isPlaying ? <Pause size={20} /> : <Play size={20} />}
          </button>
          <button
            type="button"
            onClick={onSkip}
            disabled={!currentTrack}
            className="rounded-xl border border-white/25 bg-black/30 p-2.5 text-white shadow-lg backdrop-blur-sm transition hover:border-white/40 hover:bg-black/40 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <SkipForward size={20} />
          </button>
          <div className="flex min-w-[140px] flex-1 items-center gap-2 sm:max-w-xs">
            <Volume2 size={18} className="shrink-0 text-white/90 drop-shadow" />
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(event) => onVolumeChange(Number(event.target.value))}
              className="h-1.5 w-full cursor-pointer accent-indigo-400"
            />
          </div>
        </div>

        {!hasUrl && currentTrack ? (
          <p className="mt-3 text-sm text-amber-200/95 drop-shadow">
            No YouTube link for this track. Check your YouTube Data API key and quota, or pick
            another song.
          </p>
        ) : null}

        <p className="mt-3 text-[11px] text-slate-400/90">
          Video stays visible in-frame for platform policy; controls sit above a dark overlay.
        </p>
      </div>
    </section>
  )
}
