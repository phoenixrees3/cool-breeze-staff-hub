import { useState } from 'react'
import { X, Pin } from 'lucide-react'
import { announcements } from '../data/announcements'

export default function AnnouncementBanner() {
  const [dismissed, setDismissed] = useState(() => {
    return sessionStorage.getItem('announcements-dismissed') === 'true'
  })

  const pinned = announcements.filter((a) => a.pinned)

  if (dismissed || pinned.length === 0) return null

  const handleDismiss = () => {
    sessionStorage.setItem('announcements-dismissed', 'true')
    setDismissed(true)
  }

  return (
    <div className="mb-6 space-y-3">
      {pinned.map((ann) => (
        <div
          key={ann.id}
          className="relative rounded-xl border border-amber-200 bg-amber-50 p-4 pr-12"
        >
          <div className="flex items-start gap-3">
            <Pin className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <div>
              <p className="text-sm font-semibold text-amber-900">{ann.title}</p>
              <p className="mt-1 text-sm text-amber-800">{ann.body}</p>
              <p className="mt-2 text-xs text-amber-600">
                — {ann.author}, {ann.date}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleDismiss}
            className="absolute right-3 top-3 rounded-lg p-1 text-amber-600 transition hover:bg-amber-100"
            aria-label="Dismiss announcements"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  )
}
