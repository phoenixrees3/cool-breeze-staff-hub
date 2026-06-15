import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Sparkles,
  Megaphone,
  HardHat,
  Users,
  DollarSign,
  Shield,
  Phone,
  Building2,
  ClipboardList,
  GraduationCap,
  IdCard,
  Wrench,
  Truck,
  Wind,
} from 'lucide-react'
import { currentUser } from '../../data/team'
import { COMPANY } from '../../constants'

const iconMap = {
  LayoutDashboard,
  Sparkles,
  Megaphone,
  HardHat,
  Users,
  DollarSign,
  Shield,
  Phone,
  Building2,
  ClipboardList,
  GraduationCap,
  IdCard,
  Wrench,
  Truck,
}

const mainNav = [
  { to: '/', label: 'Dashboard', icon: 'LayoutDashboard', end: true },
  { to: '/ai-assistant', label: 'AI Assistant', icon: 'Sparkles', badge: 'LIVE' },
  { to: '/announcements', label: 'Announcements', icon: 'Megaphone' },
]

const deptNav = [
  { to: '/departments/field-technicians', label: 'Field Technicians', icon: 'HardHat' },
  { to: '/departments/human-resources', label: 'Human Resources', icon: 'Users' },
  { to: '/departments/finance-accounting', label: 'Finance & Accounting', icon: 'DollarSign' },
  { to: '/departments/safety-compliance', label: 'Safety & Compliance', icon: 'Shield' },
  { to: '/departments/customer-service', label: 'Customer Service', icon: 'Phone' },
  { to: '/departments/admin-management', label: 'Admin & Management', icon: 'Building2' },
]

const resourceNav = [
  { to: '/resources/sops', label: 'SOPs & Procedures', icon: 'ClipboardList' },
  { to: '/resources/onboarding', label: 'Onboarding', icon: 'GraduationCap' },
  { to: '/resources/team-directory', label: 'Team Directory', icon: 'IdCard' },
  { to: '/resources/equipment', label: 'Equipment & Parts', icon: 'Wrench' },
  { to: '/resources/vendors', label: 'Vendor Contacts', icon: 'Truck' },
]

function NavItem({ to, label, icon, badge, end }) {
  const Icon = iconMap[icon]
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
          isActive
            ? 'border-l-[3px] border-blue-500 bg-[#1e3a5f] text-white'
            : 'border-l-[3px] border-transparent text-slate-400 hover:bg-white/5 hover:text-white'
        }`
      }
    >
      <Icon className="h-4 w-4 shrink-0" />
      <span className="flex-1">{label}</span>
      {badge && (
        <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-emerald-400">
          {badge}
        </span>
      )}
    </NavLink>
  )
}

function NavSection({ title, items }) {
  return (
    <div className="mt-6">
      <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-widest text-slate-500">
        {title}
      </p>
      <div className="space-y-0.5">
        {items.map((item) => (
          <NavItem key={item.to} {...item} />
        ))}
      </div>
    </div>
  )
}

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-60 flex-col bg-[#0f1117] text-white">
      <div className="border-b border-white/10 p-5">
        <div className="mb-3 flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600">
            <Wind className="h-5 w-5 text-white" />
          </div>
          <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-bold tracking-widest text-blue-300">
            STAFF HUB
          </span>
        </div>
        <h1 className="font-display text-xl tracking-wide">{COMPANY.name}</h1>
        <p className="mt-0.5 text-xs text-slate-500">Powered by {COMPANY.builtBy}</p>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <NavSection title="Main" items={mainNav} />
        <NavSection title="Departments" items={deptNav} />
        <NavSection title="Resources" items={resourceNav} />
      </nav>

      <div className="border-t border-white/10 p-4">
        <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-bold">
            {currentUser.initials}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{currentUser.name}</p>
            <p className="truncate text-xs text-slate-400">{currentUser.role}</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
