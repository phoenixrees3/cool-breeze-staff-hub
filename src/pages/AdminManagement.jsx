import { useState } from 'react'
import {
  ChevronDown,
  CalendarClock,
  Mail,
  FolderArchive,
  Monitor,
  ClipboardList,
  AlertCircle,
} from 'lucide-react'
import AiCTA from '../components/AiCTA'
import CopyButton from '../components/CopyButton'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { COMPANY } from '../constants'

const dispatchPriorities = [
  { priority: 1, label: 'Life safety / gas leak / CO alarm', response: 'Immediate — redirect nearest tech, call 911 if needed' },
  { priority: 2, label: 'No-cool with vulnerable occupant (elderly, infant, medical)', response: 'Same day — before 5 PM if call received by 2 PM' },
  { priority: 3, label: 'No-cool / no-heat — general residential', response: 'Same or next business day per ServiceTitan queue' },
  { priority: 4, label: 'Warranty callback (Cool Breeze install)', response: 'Within 48 hours — no diagnostic fee' },
  { priority: 5, label: 'Scheduled maintenance (Service Agreement)', response: 'Within agreed appointment window — do not bump for non-emergency' },
  { priority: 6, label: 'Install / estimate / non-urgent repair', response: 'Next available slot — communicate ETA clearly' },
]

const dispatchRules = [
  'Morning route cutoff: jobs added after 7:30 AM go to the tech with the lightest remaining load, not necessarily closest.',
  'Maximum 6 completed jobs per tech per day during summer surge (May–September). Flag overload to Dave Martinez.',
  'No tech crosses the Caloosahatchee River twice in one day unless pre-approved — optimize by side of river.',
  'Callback jobs from the same customer within 30 days route to the original tech unless they are unavailable.',
  'All emergency dispatches require Sarah Chen approval and a note in ServiceTitan with the priority reason.',
  'Customer ETA texts must go out when tech is 30 minutes away — use the ServiceTitan auto-text template.',
]

const communicationTemplates = [
  {
    id: 'appointment-confirm',
    title: 'Appointment Confirmation Text',
    text: `Hi [Customer Name], this is Cool Breeze HVAC confirming your [service type] appointment on [Date] between [Time Window]. Your technician is [Tech Name]. Our diagnostic fee is $89 (applied toward repair if approved). Reply YES to confirm or call us at (239) 555-0100 to reschedule. Thank you! — Cool Breeze HVAC, Fort Myers`,
  },
  {
    id: 'review-request',
    title: 'Post-Job Review Request',
    text: `Hi [Customer Name], thank you for choosing Cool Breeze HVAC! We hope your [AC/furnace] is running great. If you have 60 seconds, we'd love a Google review — it helps Fort Myers neighbors find reliable HVAC service: [Google Review Link]. Reply STOP to opt out. — Cool Breeze Team`,
  },
  {
    id: 'overdue-invoice',
    title: 'Overdue Invoice Email',
    text: `Subject: Cool Breeze HVAC — Invoice #[Number] Past Due

Hi [Customer Name],

Our records show invoice #[Number] for $[Amount] (service date [Date] at [Address]) is now [30/60] days past due.

Please remit payment via the link below or call our office at (239) 555-0100 to arrange a payment plan:
[Payment Link]

If you've already sent payment, please disregard this notice. Thank you for your business.

Sarah Chen
Office Manager, Cool Breeze HVAC LLC
Fort Myers, FL`,
  },
  {
    id: 'agreement-renewal',
    title: 'Service Agreement Renewal Email',
    text: `Subject: Your Cool Breeze Service Agreement Renews [Month]

Hi [Customer Name],

Your Cool Breeze Service Agreement for [Address] renews on [Date] at $[Amount]/month.

Your plan includes:
• Two seasonal tune-ups (spring cooling + fall heating check)
• Priority scheduling during Lee County summer surge
• 15% discount on all repairs and parts

No action needed — your agreement auto-renews. To update payment info or cancel, call (239) 555-0100 or reply to this email.

Thank you for trusting Cool Breeze with your home comfort.

Dave Martinez
Owner, Cool Breeze HVAC LLC`,
  },
]

const retentionRecords = [
  { recordType: 'Customer invoices & receipts', retention: '7 years', location: 'ServiceTitan + QuickBooks cloud' },
  { recordType: 'EPA refrigerant tracking logs', retention: '3 years minimum (EPA requirement)', location: 'Shop binder + digital backup in Google Drive' },
  { recordType: 'Employee personnel files', retention: 'Duration of employment + 4 years', location: 'Gusto HR (Sarah Chen admin)' },
  { recordType: 'OSHA / safety incident reports', retention: '5 years', location: 'Google Drive / Safety folder' },
  { recordType: 'Installation permits & inspections', retention: 'Permanent (per Lee County AHJ)', location: 'Job folder in ServiceTitan + physical permit copy at shop' },
  { recordType: 'Warranty registration documents', retention: 'Life of equipment warranty + 2 years', location: 'ServiceTitan job attachments' },
  { recordType: 'Vehicle maintenance logs', retention: '3 years', location: 'Fleet spreadsheet (Marcus Webb)' },
  { recordType: 'Customer signed service agreements', retention: 'Duration of agreement + 3 years', location: 'ServiceTitan + DocuSign archive' },
]

const softwareAccess = [
  {
    name: 'ServiceTitan',
    users: 'All field techs, Sarah Chen, Dave Martinez',
    purpose: 'Dispatch, invoicing, customer records, job photos',
    login: 'Company email — request access from Sarah Chen',
  },
  {
    name: 'QuickBooks Online',
    users: 'Dave Martinez, Sarah Chen, bookkeeper (external)',
    purpose: 'Accounting, payroll sync, vendor payments',
    login: 'Admin only — no field tech access',
  },
  {
    name: 'Gusto',
    users: 'All employees (self-service), Sarah Chen (admin)',
    purpose: 'Payroll, PTO requests, benefits enrollment',
    login: 'Personal email invite from HR',
  },
  {
    name: 'Google Workspace',
    users: 'All office staff, lead techs',
    purpose: 'Email, Drive (SOPs, templates), shared calendar',
    login: '@coolbreezehvac.com email required',
  },
  {
    name: 'Slack',
    users: 'All team members',
    purpose: '#dispatch, #parts, #general channels for real-time coordination',
    login: 'Invite from Sarah Chen — use mobile app in field',
  },
  {
    name: 'CompanyCam',
    users: 'Field techs, Mike Reyes (review)',
    purpose: 'Before/after job photos, roof documentation, warranty evidence',
    login: 'Van tablet login — shared per vehicle',
  },
]

const weeklyChecklistItems = [
  { id: 'wk-1', label: 'Review ServiceTitan open jobs — flag any over 7 days without closure' },
  { id: 'wk-2', label: 'Run overdue invoice report in QuickBooks and send reminders' },
  { id: 'wk-3', label: 'Confirm next week\'s schedule: no tech exceeds 6 jobs/day, river routing optimized' },
  { id: 'wk-4', label: 'Check EPA refrigerant log entries match cylinder inventory at shop' },
  { id: 'wk-5', label: 'Review Google reviews — respond to any 3-star or below within 48 hours' },
  { id: 'wk-6', label: 'Verify all tech EPA 608 and OSHA 10 certs current in Gusto' },
  { id: 'wk-7', label: 'Submit weekly revenue & job count summary to Dave Martinez (Friday by 4 PM)' },
  { id: 'wk-8', label: 'Update announcement banner if seasonal promotion or policy change applies' },
]

export default function AdminManagement() {
  const [openTemplate, setOpenTemplate] = useState('appointment-confirm')
  const [checklist, setChecklist] = useLocalStorage('admin-weekly-checklist', {})

  const toggleCheck = (id) => {
    setChecklist((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const completedCount = weeklyChecklistItems.filter((item) => checklist[item.id]).length

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-4xl tracking-wide text-slate-900">Admin &amp; Management</h1>
        <p className="mt-1 text-slate-500">
          {COMPANY.name} — dispatch rules, templates, records, and reporting for Fort Myers operations
        </p>
      </div>

      <div className="space-y-6">
        <section className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
              <CalendarClock className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">Scheduling &amp; Dispatch</h2>
          </div>

          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Priority List</h3>
          <div className="mb-6 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="pb-3 pr-4 font-semibold">#</th>
                  <th className="pb-3 pr-4 font-semibold">Job Type</th>
                  <th className="pb-3 font-semibold">Response Standard</th>
                </tr>
              </thead>
              <tbody className="text-slate-700">
                {dispatchPriorities.map((row) => (
                  <tr key={row.priority} className="border-b border-slate-100">
                    <td className="py-3 pr-4">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                        {row.priority}
                      </span>
                    </td>
                    <td className="py-3 pr-4 font-medium">{row.label}</td>
                    <td className="py-3">{row.response}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Dispatch Rules</h3>
          <ul className="space-y-2">
            {dispatchRules.map((rule) => (
              <li key={rule} className="flex items-start gap-2 text-sm text-slate-600">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-blue-500" />
                {rule}
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-[#e2e8f0] bg-white shadow-sm">
          <div className="border-b border-slate-100 p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-violet-50 p-2.5 text-violet-600">
                <Mail className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">Communication Templates</h2>
            </div>
          </div>
          {communicationTemplates.map((template) => (
            <div key={template.id} className="border-b border-slate-100 last:border-0">
              <button
                type="button"
                onClick={() => setOpenTemplate(openTemplate === template.id ? null : template.id)}
                className="flex w-full items-center justify-between p-4 text-left transition hover:bg-slate-50"
              >
                <span className="text-sm font-semibold text-slate-800">{template.title}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-slate-400 transition ${openTemplate === template.id ? 'rotate-180' : ''}`}
                />
              </button>
              {openTemplate === template.id && (
                <div className="px-4 pb-4">
                  <pre className="whitespace-pre-wrap rounded-xl border border-slate-100 bg-slate-50 p-4 font-sans text-sm leading-relaxed text-slate-700">
                    {template.text}
                  </pre>
                  <div className="mt-3">
                    <CopyButton text={template.text} />
                  </div>
                </div>
              )}
            </div>
          ))}
        </section>

        <section className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-xl bg-amber-50 p-2.5 text-amber-600">
              <FolderArchive className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">File &amp; Record Management</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="pb-3 pr-4 font-semibold">Record Type</th>
                  <th className="pb-3 pr-4 font-semibold">Retention Period</th>
                  <th className="pb-3 font-semibold">Storage Location</th>
                </tr>
              </thead>
              <tbody className="text-slate-700">
                {retentionRecords.map((row) => (
                  <tr key={row.recordType} className="border-b border-slate-100">
                    <td className="py-3 pr-4 font-medium">{row.recordType}</td>
                    <td className="py-3 pr-4">{row.retention}</td>
                    <td className="py-3">{row.location}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-600">
              <Monitor className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">Software Access List</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {softwareAccess.map((app) => (
              <div
                key={app.name}
                className="rounded-xl border border-slate-100 bg-slate-50/50 p-4 transition hover:border-blue-200 hover:shadow-sm"
              >
                <h3 className="font-bold text-slate-900">{app.name}</h3>
                <p className="mt-2 text-xs text-slate-500">
                  <span className="font-semibold text-slate-600">Users:</span> {app.users}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  <span className="font-semibold text-slate-600">Purpose:</span> {app.purpose}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  <span className="font-semibold text-slate-600">Login:</span> {app.login}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
                <ClipboardList className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">Weekly Reporting Checklist</h2>
            </div>
            <span className="text-xs font-medium text-slate-400">
              {completedCount}/{weeklyChecklistItems.length} complete · saved locally
            </span>
          </div>
          <div className="space-y-2">
            {weeklyChecklistItems.map((item) => (
              <label
                key={item.id}
                className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition ${
                  checklist[item.id]
                    ? 'border-emerald-200 bg-emerald-50/50'
                    : 'border-slate-100 bg-slate-50/50 hover:border-slate-200'
                }`}
              >
                <input
                  type="checkbox"
                  checked={!!checklist[item.id]}
                  onChange={() => toggleCheck(item.id)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
                <span
                  className={`text-sm ${checklist[item.id] ? 'text-emerald-800 line-through' : 'text-slate-700'}`}
                >
                  {item.label}
                </span>
              </label>
            ))}
          </div>
        </section>
      </div>

      <AiCTA />
    </div>
  )
}
