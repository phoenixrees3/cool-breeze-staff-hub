import { useState, useEffect, useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import { FileText, Wrench, Shield, Phone, ClipboardList } from 'lucide-react'
import { sops, sopCategories } from '../data/sops'
import SopDetailPanel from '../components/SopDetailPanel'

const categoryColors = {
  Technical: 'bg-blue-100 text-blue-700',
  Safety: 'bg-red-100 text-red-700',
  Customer: 'bg-emerald-100 text-emerald-700',
  Admin: 'bg-violet-100 text-violet-700',
}

const categoryIcons = {
  Technical: Wrench,
  Safety: Shield,
  Customer: Phone,
  Admin: ClipboardList,
}

function formatDate(dateStr) {
  return new Date(dateStr + 'T12:00:00').toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export default function SOPs() {
  const location = useLocation()
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedSop, setSelectedSop] = useState(null)

  const filteredSops = useMemo(() => {
    if (activeCategory === 'All') return sops
    return sops.filter((s) => s.category === activeCategory)
  }, [activeCategory])

  useEffect(() => {
    const sopId = location.state?.sopId
    if (sopId) {
      const sop = sops.find((s) => s.id === sopId)
      if (sop) setSelectedSop(sop)
    }
  }, [location.state?.sopId])

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-4xl tracking-wide text-slate-900">SOPs & Procedures</h1>
        <p className="mt-1 text-slate-500">
          Standard operating procedures for every Cool Breeze field and office workflow
        </p>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {sopCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              activeCategory === cat
                ? 'bg-blue-600 text-white shadow-sm'
                : 'border border-[#e2e8f0] bg-white text-slate-600 hover:border-blue-200 hover:text-blue-600'
            }`}
          >
            {cat}
            {cat !== 'All' && (
              <span className="ml-1.5 text-xs opacity-75">
                ({sops.filter((s) => s.category === cat).length})
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredSops.map((sop) => {
          const Icon = categoryIcons[sop.category] || FileText
          return (
            <button
              key={sop.id}
              type="button"
              onClick={() => setSelectedSop(sop)}
              className="group flex flex-col rounded-xl border border-[#e2e8f0] bg-white p-5 text-left shadow-sm transition hover:border-blue-200 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="rounded-xl bg-blue-50 p-3 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${categoryColors[sop.category]}`}
                >
                  {sop.category}
                </span>
              </div>
              <h2 className="mt-4 font-semibold text-slate-900 group-hover:text-blue-700">
                {sop.title}
              </h2>
              <div className="mt-3 flex items-center gap-3 text-xs text-slate-500">
                <span>{sop.stepCount} steps</span>
                <span className="text-slate-300">·</span>
                <span>Updated {formatDate(sop.lastUpdated)}</span>
              </div>
            </button>
          )
        })}
      </div>

      {selectedSop && (
        <SopDetailPanel sop={selectedSop} onClose={() => setSelectedSop(null)} />
      )}
    </div>
  )
}
