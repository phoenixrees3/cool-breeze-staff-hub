import { Pin } from 'lucide-react'
import { announcements } from '../data/announcements'

export default function AnnouncementsPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-4xl tracking-wide text-slate-900">Announcements</h1>
        <p className="mt-1 text-slate-500">Company-wide updates from leadership</p>
      </div>

      <div className="space-y-4">
        {announcements.map((ann) => (
          <article
            key={ann.id}
            className={`rounded-xl border bg-white p-6 shadow-sm ${
              ann.pinned ? 'border-amber-200' : 'border-[#e2e8f0]'
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  {ann.pinned && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-700">
                      <Pin className="h-3 w-3" /> Pinned
                    </span>
                  )}
                  <span className="text-xs text-slate-400">{ann.date}</span>
                </div>
                <h2 className="mt-2 text-lg font-bold text-slate-900">{ann.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{ann.body}</p>
                <p className="mt-4 text-xs font-medium text-slate-500">
                  {ann.author} · {ann.role}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
