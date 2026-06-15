import { useState, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import TopBar from './TopBar'
import SearchOverlay from '../SearchOverlay'

const routeLabels = {
  '/': [],
  '/ai-assistant': [{ label: 'AI Assistant' }],
  '/announcements': [{ label: 'Announcements' }],
  '/departments/field-technicians': [{ label: 'Field Technicians' }],
  '/departments/human-resources': [{ label: 'Human Resources' }],
  '/departments/finance-accounting': [{ label: 'Finance & Accounting' }],
  '/departments/safety-compliance': [{ label: 'Safety & Compliance' }],
  '/departments/customer-service': [{ label: 'Customer Service' }],
  '/departments/admin-management': [{ label: 'Admin & Management' }],
  '/resources/sops': [{ label: 'SOPs & Procedures' }],
  '/resources/onboarding': [{ label: 'Onboarding' }],
  '/resources/team-directory': [{ label: 'Team Directory' }],
  '/resources/equipment': [{ label: 'Equipment & Parts' }],
  '/resources/vendors': [{ label: 'Vendor Contacts' }],
}

export default function Layout() {
  const [searchOpen, setSearchOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  const breadcrumbItems = routeLabels[location.pathname] || [{ label: 'Page' }]

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <Sidebar />
      <div className="ml-60 flex min-h-screen flex-col">
        <TopBar
          breadcrumbItems={breadcrumbItems}
          onSearchOpen={() => setSearchOpen(true)}
        />
        <main className="flex-1 p-6 lg:p-8">
          <div key={location.pathname} className="page-enter mx-auto max-w-6xl">
            <Outlet />
          </div>
        </main>
      </div>
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  )
}
