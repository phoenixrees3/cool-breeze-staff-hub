import { useState } from 'react'
import { X, Building2, Wrench, Shield, Phone, Hammer, Sparkles, CheckCircle2 } from 'lucide-react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { CHATGPT_URL } from '../constants'

const modules = [
  {
    id: 'company-overview',
    title: 'Company Overview',
    progress: 100,
    icon: Building2,
    color: 'text-blue-600 bg-blue-50',
    content: {
      heading: 'Welcome to Cool Breeze HVAC',
      sections: [
        {
          title: 'Who We Are',
          body: 'Cool Breeze HVAC LLC is a full-service heating and air conditioning company based in Fort Myers, Florida. We serve Lee County and Collier County with residential and light commercial HVAC installation, repair, and maintenance.',
        },
        {
          title: 'Leadership',
          body: 'Dave Martinez (Owner/GM) and Mike Reyes (Lead Technician) lead field operations. Sarah Chen manages the office, scheduling, and billing. Lisa Torres handles customer service and dispatch coordination.',
        },
        {
          title: 'Our Values',
          body: 'Safety first, honest pricing, and same-day reliability during Southwest Florida summer surge. Every technician represents the Cool Breeze brand on-site — professional appearance, clear communication, and clean job sites are non-negotiable.',
        },
        {
          title: 'Shop Location',
          body: '4821 Metro Pkwy, Fort Myers, FL. Report here at 7:00 AM on your first day. Morning huddles run daily at 7:15 AM before dispatch.',
        },
      ],
    },
  },
  {
    id: 'technical',
    title: 'Technical Training',
    progress: 70,
    icon: Wrench,
    color: 'text-emerald-600 bg-emerald-50',
    content: {
      heading: 'Technical Training Modules',
      sections: [
        {
          title: 'System Types',
          body: 'Focus on the four most common system types in our market: single-stage split AC, heat pump, gas furnace, and light commercial rooftop units. Review wiring diagrams for Carrier, Trane, Lennox, Rheem, and Goodman equipment.',
        },
        {
          title: 'Installation Standards',
          body: 'Complete the Residential AC Installation and Furnace Installation SOPs in the Staff Hub. Pay special attention to Fort Myers climate zone charging (93°F DB design) and condensate drain requirements for high humidity.',
        },
        {
          title: 'Diagnostics & Repair',
          body: 'Practice superheat/subcooling calculations, capacitor and contactor testing, and compressor amp draw diagnostics. Review the Refrigerant Recharge Procedure and Seasonal Maintenance Checklist SOPs.',
        },
        {
          title: 'Remaining Tasks',
          body: 'Complete supervised solo maintenance calls (2–3 per day) and pass the technical assessment with Mike Reyes before marking this module 100% complete.',
        },
      ],
    },
  },
  {
    id: 'safety',
    title: 'Safety Protocols',
    progress: 40,
    icon: Shield,
    color: 'text-red-600 bg-red-50',
    content: {
      heading: 'Safety & Compliance Training',
      sections: [
        {
          title: 'Required Certifications',
          body: 'EPA Section 608 certification is mandatory before handling refrigerant. OSHA 10 is required for all field technicians. Carry certification cards in your wallet and a copy in the van.',
        },
        {
          title: 'Core Safety SOPs',
          body: 'Study and sign off on: Lockout/Tagout Procedure, Refrigerant Handling & Safety, and Ladder & Roof Safety Protocol. These are tested during your Week 1 review with Dave Martinez.',
        },
        {
          title: 'Heat Illness Prevention',
          body: 'Fort Myers field work in summer requires hydration breaks every 90 minutes, shade when possible, and buddy checks during attic work. Report any heat-related symptoms immediately.',
        },
        {
          title: 'Remaining Tasks',
          body: 'Complete the Cool Breeze safety orientation sign-off form and schedule EPA 608 exam if not yet certified. Shadow a senior tech through a LOTO procedure on a live condenser.',
        },
      ],
    },
  },
  {
    id: 'customer',
    title: 'Customer Service',
    progress: 20,
    icon: Phone,
    color: 'text-amber-600 bg-amber-50',
    content: {
      heading: 'Customer Service Training',
      sections: [
        {
          title: 'On-Site Standards',
          body: 'Wear branded polos, shoe covers in homes, and lay drop cloths before opening equipment. Introduce yourself, explain what you are doing, and keep the customer informed of any findings before proceeding with additional work.',
        },
        {
          title: 'Key SOPs',
          body: 'Review Customer Job Sign-Off Process, Customer Complaint Handling, and Warranty Claim Process in the Staff Hub. Practice the 5-step complaint framework: Listen, Acknowledge, Investigate, Resolve, Follow Up.',
        },
        {
          title: 'Communication Scripts',
          body: 'Use the Customer Service department page for phone scripts, booking flow, and review generation. Never argue pricing on-site — offer a callback from Sarah or Dave within 2 hours.',
        },
        {
          title: 'Remaining Tasks',
          body: 'Complete 4 ride-along calls with a mentor and debrief customer interactions after each call. Role-play a complaint callback with Lisa Torres.',
        },
      ],
    },
  },
  {
    id: 'tools',
    title: 'Tools & Systems',
    progress: 0,
    icon: Hammer,
    color: 'text-violet-600 bg-violet-50',
    content: {
      heading: 'Tools, Van & Software Training',
      sections: [
        {
          title: 'ServiceTitan Mobile',
          body: 'Learn clock in/out, job assignment, invoicing, photo documentation, refrigerant logging, and customer sign-off workflows. All jobs must be closed and timesheets submitted before end of day.',
        },
        {
          title: 'Van Stocking',
          body: 'Review the van stocking checklist with your mentor. Verify filters, capacitors, contactors, meters, recovery equipment, and PPE are present before leaving the shop each morning.',
        },
        {
          title: 'Staff Hub',
          body: 'Bookmark the Staff Hub for SOPs, equipment catalog, vendor contacts, and team directory. Use Cmd+K (Ctrl+K) to search across all resources from any page.',
        },
        {
          title: 'Getting Started',
          body: 'Day 4 of onboarding covers field app and admin training. Complete the ServiceTitan walkthrough with Sarah Chen and set up login credentials for all systems.',
        },
      ],
    },
  },
  {
    id: 'breeze-ai',
    title: 'Breeze AI',
    progress: 0,
    icon: Sparkles,
    color: 'text-cyan-600 bg-cyan-50',
    content: {
      heading: 'Breeze AI Assistant',
      sections: [
        {
          title: 'What Breeze Knows',
          body: 'Breeze is trained on every Cool Breeze SOP, safety protocol, pricing guide, and customer script. Use it in the field for quick reference — not as a substitute for certified training or supervisor approval.',
        },
        {
          title: 'How to Ask',
          body: 'Be specific: mention equipment type, refrigerant, line-set length, or SOP name. Example: "Walk me through LOTO before replacing a condenser fan motor on a Carrier 3-ton split."',
        },
        {
          title: 'Access Points',
          body: 'Open Breeze via ChatGPT or Claude from the AI Assistant page or from any SOP detail panel. Copy example questions from the AI Assistant page to get started quickly.',
        },
        {
          title: 'Getting Started',
          body: 'Complete the Breeze AI orientation quiz and ask Breeze three field-relevant questions during your first supervised solo call. Document responses in your Week 1 review notes.',
        },
      ],
    },
  },
]

const defaultChecklist = {
  'paperwork-complete': false,
  'uniforms-issued': false,
  'epa-608-scheduled': false,
  'safety-orientation': false,
  'servicetitan-login': false,
  'van-tour-complete': false,
  'mentor-assigned': false,
  'business-cards-issued': false,
}

const checklistItems = [
  { id: 'paperwork-complete', label: 'I-9, W-4, and handbook acknowledgment completed' },
  { id: 'uniforms-issued', label: 'Uniforms issued (3 polos, 2 work pants, name badge)' },
  { id: 'epa-608-scheduled', label: 'EPA 608 exam scheduled (if not yet certified)' },
  { id: 'safety-orientation', label: 'Safety orientation signed off' },
  { id: 'servicetitan-login', label: 'ServiceTitan and Staff Hub login credentials set up' },
  { id: 'van-tour-complete', label: 'Van tour and stocking checklist reviewed' },
  { id: 'mentor-assigned', label: 'Mentor technician assigned for ride-alongs' },
  { id: 'business-cards-issued', label: 'Cool Breeze business cards issued' },
]

const weekOneSchedule = [
  {
    day: 'Day 1 — Monday',
    focus: 'Welcome & Paperwork',
    activities: 'Shop arrival 7:00 AM · I-9, W-4, direct deposit · Uniform and locker assignment · Team introduction at morning huddle · Van orientation and inventory room tour',
  },
  {
    day: 'Day 2 — Tuesday',
    focus: 'Safety Training',
    activities: 'Cool Breeze safety orientation (LOTO, refrigerant, ladder/roof, heat illness) · EPA 608 requirement review · Begin ride-along with mentor (4–6 service calls)',
  },
  {
    day: 'Day 3 — Wednesday',
    focus: 'Ride-Along Continued',
    activities: 'Full day ride-along with mentor · Mix of maintenance, diagnostic, and repair calls · Debrief after each call · Review top 5 manufacturer equipment types',
  },
  {
    day: 'Day 4 — Thursday',
    focus: 'Systems & Field App',
    activities: 'ServiceTitan mobile training · Staff Hub walkthrough · Supervised solo calls begin (2–3 simple maintenance jobs) · Mentor available by phone or in van',
  },
  {
    day: 'Day 5 — Friday',
    focus: 'Week 1 Review',
    activities: 'Supervised solo calls (maintenance, tune-ups, capacitor replacements) · 30-minute check-in with Dave or Mike · Week 2 goals set · Business cards and team directory update',
  },
]

function ModulePanel({ module, onClose }) {
  if (!module) return null
  const Icon = module.icon

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        type="button"
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close panel"
      />
      <div className="relative flex h-full w-full max-w-xl flex-col bg-white shadow-2xl animate-fade-in">
        <div className="flex items-start justify-between border-b border-slate-100 p-6">
          <div className="flex items-start gap-4">
            <div className={`rounded-xl p-3 ${module.color}`}>
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">{module.content.heading}</h2>
              <p className="mt-1 text-sm text-slate-500">
                {module.title} · {module.progress}% complete
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-6">
          <div className="space-y-6">
            {module.content.sections.map((section) => (
              <div key={section.title}>
                <h3 className="font-semibold text-slate-900">{section.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{section.body}</p>
              </div>
            ))}
          </div>
          {module.id === 'breeze-ai' && (
            <a
              href={CHATGPT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Open Breeze AI
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Onboarding() {
  const [selectedModule, setSelectedModule] = useState(null)
  const [checklist, setChecklist] = useLocalStorage('onboarding-checklist', defaultChecklist)

  const completedCount = checklistItems.filter((item) => checklist[item.id]).length

  const toggleChecklistItem = (id) => {
    setChecklist((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-4xl tracking-wide text-slate-900">Onboarding</h1>
        <p className="mt-1 text-slate-500">
          New hire training modules, checklist, and Week 1 schedule
        </p>
      </div>

      <h2 className="mb-4 text-lg font-bold text-slate-900">Training Modules</h2>
      <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {modules.map((mod) => {
          const Icon = mod.icon
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => setSelectedModule(mod)}
              className="group rounded-xl border border-[#e2e8f0] bg-white p-5 text-left shadow-sm transition hover:border-blue-200 hover:shadow-md"
            >
              <div className="flex items-center gap-3">
                <div className={`rounded-xl p-2.5 ${mod.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900 group-hover:text-blue-700">
                    {mod.title}
                  </h3>
                  <p className="text-xs text-slate-500">{mod.progress}% complete</p>
                </div>
              </div>
              <div className="mt-4">
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-blue-600 transition-all"
                    style={{ width: `${mod.progress}%` }}
                  />
                </div>
              </div>
            </button>
          )
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">New Hire Checklist</h2>
            <span className="text-sm text-slate-500">
              {completedCount} / {checklistItems.length} done
            </span>
          </div>
          <ul className="space-y-3">
            {checklistItems.map((item) => (
              <li key={item.id}>
                <label className="flex cursor-pointer items-start gap-3 rounded-lg p-2 transition hover:bg-slate-50">
                  <input
                    type="checkbox"
                    checked={!!checklist[item.id]}
                    onChange={() => toggleChecklistItem(item.id)}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span
                    className={`text-sm ${checklist[item.id] ? 'text-slate-400 line-through' : 'text-slate-700'}`}
                  >
                    {item.label}
                  </span>
                  {checklist[item.id] && (
                    <CheckCircle2 className="ml-auto h-4 w-4 shrink-0 text-emerald-500" />
                  )}
                </label>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-slate-900">Week 1 Schedule</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="pb-3 pr-4 font-semibold text-slate-900">Day</th>
                  <th className="pb-3 pr-4 font-semibold text-slate-900">Focus</th>
                  <th className="pb-3 font-semibold text-slate-900">Activities</th>
                </tr>
              </thead>
              <tbody>
                {weekOneSchedule.map((row, i) => (
                  <tr
                    key={row.day}
                    className={i < weekOneSchedule.length - 1 ? 'border-b border-slate-50' : ''}
                  >
                    <td className="py-3 pr-4 align-top font-medium text-slate-800">{row.day}</td>
                    <td className="py-3 pr-4 align-top">
                      <span className="inline-block rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                        {row.focus}
                      </span>
                    </td>
                    <td className="py-3 align-top text-slate-600">{row.activities}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {selectedModule && (
        <ModulePanel module={selectedModule} onClose={() => setSelectedModule(null)} />
      )}
    </div>
  )
}
