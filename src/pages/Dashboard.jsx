import { Link } from 'react-router-dom'
import {
  FileText,
  Sparkles,
  Users,
  ArrowRight,
  ExternalLink,
  HardHat,
  DollarSign,
  Shield,
  Phone,
  Building2,
} from 'lucide-react'
import { departments } from '../data/departments'
import { recentUpdates } from '../data/announcements'
import AnnouncementBanner from '../components/AnnouncementBanner'
import { CHATGPT_URL, CLAUDE_URL } from '../constants'

const iconMap = {
  HardHat,
  Users,
  DollarSign,
  Shield,
  Phone,
  Building2,
}

export default function Dashboard() {
  const stats = [
    { label: 'Total SOPs', value: '24', icon: FileText, color: 'text-blue-600 bg-blue-50' },
    { label: 'AI Queries Today', value: '47', icon: Sparkles, color: 'text-violet-600 bg-violet-50' },
    { label: 'Team Members', value: '8', icon: Users, color: 'text-emerald-600 bg-emerald-50' },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-4xl tracking-wide text-slate-900">
          Welcome back, Mike
        </h1>
        <p className="mt-1 text-slate-500">
          Cool Breeze HVAC Staff Hub — Fort Myers, FL
        </p>
      </div>

      <AnnouncementBanner />

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-[#e2e8f0] bg-white p-5 shadow-sm transition hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">{stat.label}</p>
                <p className="mt-1 text-3xl font-bold text-slate-900">{stat.value}</p>
              </div>
              <div className={`rounded-xl p-3 ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h2 className="mb-4 text-lg font-bold text-slate-900">Quick Access</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {departments.map((dept) => {
              const Icon = iconMap[dept.icon]
              return (
                <Link
                  key={dept.id}
                  to={dept.path}
                  className="group flex items-start gap-4 rounded-xl border border-[#e2e8f0] bg-white p-5 shadow-sm transition hover:border-blue-200 hover:shadow-md"
                >
                  <div className="rounded-xl bg-blue-50 p-3 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-900">{dept.name}</h3>
                    <p className="mt-1 text-sm text-slate-500">{dept.description}</p>
                  </div>
                  <ArrowRight className="mt-1 h-4 w-4 text-slate-300 transition group-hover:text-blue-500" />
                </Link>
              )
            })}
          </div>
        </div>

        <div>
          <h2 className="mb-4 text-lg font-bold text-slate-900">Recent Updates</h2>
          <div className="rounded-xl border border-[#e2e8f0] bg-white shadow-sm">
            {recentUpdates.map((update, i) => (
              <div
                key={update.id}
                className={`p-4 ${i < recentUpdates.length - 1 ? 'border-b border-slate-100' : ''}`}
              >
                <p className="text-xs text-slate-400">{update.date}</p>
                <p className="mt-1 text-sm font-medium text-slate-800">{update.title}</p>
                <span className="mt-2 inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                  {update.department}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 rounded-xl border border-blue-100 bg-gradient-to-br from-blue-600 to-blue-700 p-6 text-white shadow-lg shadow-blue-600/20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-3xl tracking-wide">Ask Breeze AI</h2>
            <p className="mt-2 max-w-lg text-sm text-blue-100">
              Breeze is trained on every Cool Breeze SOP, safety protocol, pricing guide, and
              customer script. Get field-ready answers in seconds.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={CHATGPT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
            >
              Open in ChatGPT
              <ExternalLink className="h-4 w-4" />
            </a>
            <a
              href={CLAUDE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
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
