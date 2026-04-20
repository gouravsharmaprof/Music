import { Sparkles } from "lucide-react"

export function MoodPromptForm({ value, onChange, onSubmit, isLoading }) {
  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-slate-700 bg-slate-900/80 p-5">
      <label htmlFor="mood" className="mb-2 block text-sm font-medium text-slate-200">
        Tell the AI your mood or activity
      </label>
      <textarea
        id="mood"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="I'm coding a complex circuit and need lo-fi focus music."
        className="min-h-24 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none ring-indigo-400 transition focus:ring-2"
      />
      <button
        type="submit"
        disabled={isLoading || !value.trim()}
        className="mt-4 inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Sparkles size={16} />
        {isLoading ? "Curating playlist..." : "Generate playlist"}
      </button>
    </form>
  )
}
