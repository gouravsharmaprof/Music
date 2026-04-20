import { Music } from "lucide-react"

export function PlaylistPanel({ playlist, currentIndex, onSelect }) {
  return (
    <section className="rounded-2xl border border-slate-700 bg-slate-900/80 p-5">
      <h2 className="mb-4 text-lg font-semibold text-slate-100">Curated Playlist</h2>
      {playlist.length === 0 ? (
        <p className="text-sm text-slate-400">No tracks yet. Generate from your mood prompt.</p>
      ) : (
        <ul className="space-y-2">
          {playlist.map((track, index) => (
            <li key={`${track.title}-${track.artist}-${index}`}>
              <button
                onClick={() => onSelect(index)}
                className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left transition ${
                  currentIndex === index
                    ? "border-indigo-400 bg-indigo-500/10"
                    : "border-slate-700 bg-slate-950 hover:border-slate-500"
                }`}
              >
                <div>
                  <p className="text-sm font-medium text-slate-100">{track.title}</p>
                  <p className="text-xs text-slate-400">{track.artist}</p>
                </div>
                <Music size={14} className="text-slate-400" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
