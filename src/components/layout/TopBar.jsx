import { Search } from 'lucide-react'
import Breadcrumb from '../Breadcrumb'

export default function TopBar({ breadcrumbItems, onSearchOpen }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/80 px-6 backdrop-blur-md">
      <Breadcrumb items={breadcrumbItems} />

      <button
        type="button"
        onClick={onSearchOpen}
        className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-500 transition hover:border-blue-300 hover:bg-white hover:text-slate-700"
      >
        <Search className="h-4 w-4" />
        <span className="hidden sm:inline">Search Staff Hub...</span>
        <kbd className="hidden rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-slate-400 md:inline">
          ⌘K
        </kbd>
      </button>
    </header>
  )
}
