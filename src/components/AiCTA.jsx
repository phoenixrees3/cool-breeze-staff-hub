import { Sparkles, ExternalLink } from 'lucide-react'
import { CHATGPT_URL, CLAUDE_URL } from '../constants'

export default function AiCTA({ compact = false }) {
  return (
    <div
      className={`rounded-xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-6 shadow-sm ${compact ? '' : 'mt-8'}`}
    >
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
          <Sparkles className="h-6 w-6" />
        </div>
        <div className="flex-1">
          <h3 className="font-display text-2xl tracking-wide text-slate-900">
            Ask Breeze AI
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">
            Breeze knows every Cool Breeze SOP, pricing guide, safety protocol, and
            customer script. Get instant answers in the field or at the office.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={CHATGPT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Open in ChatGPT
              <ExternalLink className="h-4 w-4" />
            </a>
            <a
              href={CLAUDE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-600"
            >
              Open in Claude
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
