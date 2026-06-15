import { X, AlertTriangle, ExternalLink } from 'lucide-react'
import { CHATGPT_URL } from '../constants'

const categoryColors = {
  Technical: 'bg-blue-100 text-blue-700',
  Safety: 'bg-red-100 text-red-700',
  Customer: 'bg-emerald-100 text-emerald-700',
  Admin: 'bg-violet-100 text-violet-700',
}

export default function SopDetailPanel({ sop, onClose }) {
  if (!sop) return null

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        type="button"
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close panel"
      />
      <div className="relative flex h-full w-full max-w-xl flex-col bg-white shadow-2xl animate-fade-in">
        <div className="flex items-start justify-between border-b border-slate-100 p-6">
          <div>
            <span
              className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${categoryColors[sop.category]}`}
            >
              {sop.category}
            </span>
            <h2 className="mt-2 text-xl font-bold text-slate-900">{sop.title}</h2>
            <p className="mt-1 text-sm text-slate-500">
              {sop.stepCount} steps · Updated {sop.lastUpdated} · Owner: {sop.owner}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {sop.warning && (
            <div className="mb-6 flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
              <AlertTriangle className="h-5 w-5 shrink-0 text-red-500" />
              <p className="text-sm text-red-800">{sop.warning}</p>
            </div>
          )}

          <ol className="space-y-4">
            {sop.steps.map((step, i) => (
              <li key={i} className="flex gap-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                  {i + 1}
                </span>
                <p className="pt-0.5 text-sm leading-relaxed text-slate-700">{step}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="border-t border-slate-100 p-6">
          <a
            href={CHATGPT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Ask Breeze AI about this SOP
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  )
}
