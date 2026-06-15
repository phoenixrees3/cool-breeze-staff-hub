import { useState, useEffect, useMemo } from 'react'
import { Search, X, FileText, Users, Building2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { sops } from '../data/sops'
import { teamMembers } from '../data/team'
import { departments } from '../data/departments'

export default function SearchOverlay({ open, onClose }) {
  const [query, setQuery] = useState('')

  useEffect(() => {
    if (!open) setQuery('')
  }, [open])

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    if (open) window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  const results = useMemo(() => {
    if (!query.trim()) return null
    const q = query.toLowerCase()

    const sopResults = sops.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q)
    )
    const deptResults = departments.filter((d) =>
      d.name.toLowerCase().includes(q)
    )
    const teamResults = teamMembers.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q) ||
        m.department.toLowerCase().includes(q)
    )

    return { sopResults, deptResults, teamResults }
  }, [query])

  if (!open) return null

  const hasResults =
    results &&
    (results.sopResults.length > 0 ||
      results.deptResults.length > 0 ||
      results.teamResults.length > 0)

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/50 p-4 pt-24 backdrop-blur-sm">
      <div className="w-full max-w-2xl animate-fade-in overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3">
          <Search className="h-5 w-5 text-slate-400" />
          <input
            autoFocus
            type="text"
            placeholder="Search SOPs, departments, team members..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent text-base outline-none placeholder:text-slate-400"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2">
          {!query.trim() && (
            <p className="px-3 py-8 text-center text-sm text-slate-400">
              Start typing to search across the Staff Hub
            </p>
          )}

          {query.trim() && !hasResults && (
            <p className="px-3 py-8 text-center text-sm text-slate-500">
              No results for &ldquo;{query}&rdquo;
            </p>
          )}

          {results?.deptResults.length > 0 && (
            <ResultGroup icon={Building2} title="Departments">
              {results.deptResults.map((d) => (
                <Link
                  key={d.id}
                  to={d.path}
                  onClick={onClose}
                  className="block rounded-lg px-3 py-2.5 transition hover:bg-slate-50"
                >
                  <p className="font-medium text-slate-800">{d.name}</p>
                  <p className="text-xs text-slate-500">{d.description}</p>
                </Link>
              ))}
            </ResultGroup>
          )}

          {results?.sopResults.length > 0 && (
            <ResultGroup icon={FileText} title="SOPs & Procedures">
              {results.sopResults.map((s) => (
                <Link
                  key={s.id}
                  to="/resources/sops"
                  onClick={onClose}
                  state={{ sopId: s.id }}
                  className="block rounded-lg px-3 py-2.5 transition hover:bg-slate-50"
                >
                  <p className="font-medium text-slate-800">{s.title}</p>
                  <p className="text-xs text-slate-500">
                    {s.category} · {s.stepCount} steps
                  </p>
                </Link>
              ))}
            </ResultGroup>
          )}

          {results?.teamResults.length > 0 && (
            <ResultGroup icon={Users} title="Team Directory">
              {results.teamResults.map((m) => (
                <Link
                  key={m.id}
                  to="/resources/team-directory"
                  onClick={onClose}
                  className="block rounded-lg px-3 py-2.5 transition hover:bg-slate-50"
                >
                  <p className="font-medium text-slate-800">{m.name}</p>
                  <p className="text-xs text-slate-500">
                    {m.role} · {m.department}
                  </p>
                </Link>
              ))}
            </ResultGroup>
          )}
        </div>
      </div>
    </div>
  )
}

function ResultGroup({ icon: Icon, title, children }) {
  return (
    <div className="mb-2">
      <div className="flex items-center gap-2 px-3 py-2">
        <Icon className="h-4 w-4 text-blue-500" />
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          {title}
        </span>
      </div>
      {children}
    </div>
  )
}
