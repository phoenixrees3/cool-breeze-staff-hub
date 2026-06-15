import { useState, useMemo } from 'react'
import { Search, Mail, Phone } from 'lucide-react'
import { teamMembers } from '../data/team'

const departmentColors = {
  'Admin & Management': 'bg-violet-100 text-violet-700',
  'Field Technicians': 'bg-blue-100 text-blue-700',
  'Customer Service': 'bg-emerald-100 text-emerald-700',
}

export default function TeamDirectory() {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    if (!query.trim()) return teamMembers
    const q = query.toLowerCase()
    return teamMembers.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q) ||
        m.department.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.certifications.some((c) => c.toLowerCase().includes(q))
    )
  }, [query])

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-4xl tracking-wide text-slate-900">Team Directory</h1>
        <p className="mt-1 text-slate-500">
          Cool Breeze staff contacts, roles, and certifications
        </p>
      </div>

      <div className="relative mb-6 max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search by name, role, department, or certification..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded-xl border border-[#e2e8f0] bg-white py-2.5 pl-10 pr-4 text-sm shadow-sm outline-none transition focus:border-blue-300 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="py-12 text-center text-sm text-slate-500">
          No team members match &ldquo;{query}&rdquo;
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((member) => (
            <article
              key={member.id}
              className="rounded-xl border border-[#e2e8f0] bg-white p-5 shadow-sm transition hover:shadow-md"
            >
              <div className="flex items-start gap-4">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${member.avatarColor}`}
                >
                  {member.initials}
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="font-semibold text-slate-900">{member.name}</h2>
                  <p className="text-sm text-slate-500">{member.role}</p>
                  <span
                    className={`mt-2 inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${departmentColors[member.department] || 'bg-slate-100 text-slate-600'}`}
                  >
                    {member.department}
                  </span>
                </div>
              </div>

              <div className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                <a
                  href={`tel:${member.phone.replace(/\D/g, '')}`}
                  className="flex items-center gap-2 text-sm text-slate-600 transition hover:text-blue-600"
                >
                  <Phone className="h-4 w-4 shrink-0 text-slate-400" />
                  {member.phone}
                </a>
                <a
                  href={`mailto:${member.email}`}
                  className="flex items-center gap-2 text-sm text-slate-600 transition hover:text-blue-600"
                >
                  <Mail className="h-4 w-4 shrink-0 text-slate-400" />
                  <span className="truncate">{member.email}</span>
                </a>
              </div>

              {member.certifications.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {member.certifications.map((cert) => (
                    <span
                      key={cert}
                      className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600"
                    >
                      {cert}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
