import { useState, useMemo } from 'react'
import { Search, Package } from 'lucide-react'
import { equipment, equipmentCategories } from '../data/equipment'

const categoryColors = {
  Filters: 'bg-emerald-100 text-emerald-700',
  Refrigerant: 'bg-cyan-100 text-cyan-700',
  Tools: 'bg-violet-100 text-violet-700',
  Parts: 'bg-blue-100 text-blue-700',
}

function formatCost(cost) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cost)
}

export default function EquipmentParts() {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = useMemo(() => {
    let items = equipment
    if (activeCategory !== 'All') {
      items = items.filter((e) => e.category === activeCategory)
    }
    if (query.trim()) {
      const q = query.toLowerCase()
      items = items.filter(
        (e) =>
          e.name.toLowerCase().includes(q) ||
          e.partNumber.toLowerCase().includes(q) ||
          e.supplier.toLowerCase().includes(q) ||
          e.notes.toLowerCase().includes(q)
      )
    }
    return items
  }, [query, activeCategory])

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-4xl tracking-wide text-slate-900">Equipment & Parts</h1>
        <p className="mt-1 text-slate-500">
          Van stock catalog — {equipment.length} items across filters, refrigerant, tools, and parts
        </p>
      </div>

      <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-md flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search parts, part numbers, suppliers..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-xl border border-[#e2e8f0] bg-white py-2.5 pl-10 pr-4 text-sm shadow-sm outline-none transition focus:border-blue-300 focus:ring-2 focus:ring-blue-100"
          />
        </div>
        <p className="text-sm text-slate-500">
          Showing {filtered.length} of {equipment.length} items
        </p>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {equipmentCategories.map((cat) => (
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
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="py-12 text-center text-sm text-slate-500">No items match your filters</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="flex flex-col rounded-xl border border-[#e2e8f0] bg-white p-5 shadow-sm transition hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
                  <Package className="h-5 w-5" />
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${categoryColors[item.category]}`}
                >
                  {item.category}
                </span>
              </div>
              <h2 className="mt-3 font-semibold text-slate-900">{item.name}</h2>
              <p className="mt-1 font-mono text-xs text-slate-500">{item.partNumber}</p>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-500">Supplier</dt>
                  <dd className="text-right font-medium text-slate-800">{item.supplier}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-500">Unit cost</dt>
                  <dd className="font-semibold text-slate-900">{formatCost(item.unitCost)}</dd>
                </div>
              </dl>
              <p className="mt-4 border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-600">
                {item.notes}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
