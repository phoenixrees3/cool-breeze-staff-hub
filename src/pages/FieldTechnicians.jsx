import { useState } from 'react'
import {
  ChevronDown,
  AlertTriangle,
  Truck,
  ClipboardCheck,
  MapPin,
  Shield,
} from 'lucide-react'
import AiCTA from '../components/AiCTA'
import CopyButton from '../components/CopyButton'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { COMPANY } from '../constants'

const dispatchCards = [
  {
    id: 'pre-dispatch',
    title: 'Pre-Dispatch (Office → Van)',
    items: [
      'Confirm job in ServiceTitan: customer name, address, gate code, and equipment on file',
      'Review work order notes for prior callbacks, warranty status, and parts pre-staged',
      'Verify EPA 608 card, OSHA 10, and NATE credentials are current before leaving shop',
      'Load van with filters, capacitors, contactors, and drain pan tablets matched to job type',
      'Text dispatch ETA when en route — use the Cool Breeze template in the field app',
    ],
  },
  {
    id: 'arrival',
    title: 'Arrival & Customer Contact',
    items: [
      'Park on the street or driveway — never block a neighbor\'s access in gated communities',
      'Knock or ring once, wait 60 seconds, then call the customer on file if no answer',
      'Introduce yourself: "Hi, I\'m [name] with Cool Breeze HVAC, here for your [service type]"',
      'Put on boot covers before entering — mandatory in all Fort Myers residential homes',
      'Confirm the work scope with the homeowner before opening panels or starting diagnostics',
    ],
  },
  {
    id: 'safety-arrival',
    title: 'Arrival Safety Check',
    items: [
      'Locate electrical disconnect and gas shutoff (if applicable) before touching equipment',
      'Inspect attic access for wasp nests and unstable pull-down ladders — common in Lee County',
      'Check for standing water near outdoor units after heavy rain; do not energize flooded equipment',
      'Verify ladder placement on firm ground — use leg levelers on sloped Florida lot grades',
      'Don PPE: safety glasses, gloves, and hearing protection when operating power tools',
    ],
  },
]

const onSiteProtocol = [
  'Lock out and tag out all power sources before opening electrical compartments. Verify zero voltage with a multimeter — never trust a disconnect alone.',
  'Place a drop cloth and floor protection mat before bringing tools indoors. Protect tile, wood, and carpet in high-humidity homes where condensation drips are common.',
  'Run diagnostics in order: visual inspection → electrical readings → refrigerant pressures → airflow/static pressure → temperature split. Document each reading in ServiceTitan.',
  'Call dispatch before ordering any part over $75 not pre-approved on the work order. Gulf Coast Refrigerants and Sunbelt HVAC Supply are preferred vendors.',
  'Explain findings to the customer in plain language before presenting repair options. Never use scare tactics — state facts and show readings when possible.',
  'Collect payment or obtain signature on the work authorization before leaving if repairs were completed. No "bill later" without Sarah Chen\'s approval.',
  'Photograph the completed work, nameplate data, and any code violations found. Upload to the job record within 30 minutes of completion.',
]

const jobCompletionSteps = [
  { id: 'jc-1', label: 'Restore all power and verify system operation in every mode tested' },
  { id: 'jc-2', label: 'Clean work area — remove debris, old parts, and packaging from customer property' },
  { id: 'jc-3', label: 'Review findings and completed work with the homeowner; answer all questions' },
  { id: 'jc-4', label: 'Collect payment or process financing authorization in ServiceTitan' },
  { id: 'jc-5', label: 'Leave Cool Breeze door hanger with filter size, maintenance date, and review QR code' },
  { id: 'jc-6', label: 'Log refrigerant added/recovered on the EPA tracking sheet if applicable' },
  { id: 'jc-7', label: 'Mark job complete in ServiceTitan with notes, photos, and parts used' },
  { id: 'jc-8', label: 'Text dispatch "job complete" with next-job readiness status' },
]

const vanStartChecklist = [
  'Check tire pressure, oil level, and coolant — report issues to Marcus Webb before 7:30 AM',
  'Verify refrigerant cylinders are secured upright with caps on and log sheet matches inventory',
  'Confirm stock levels: MERV 11 filters (16x25x1, 20x25x1), 45+5 capacitors, 2-pole contactors',
  'Test ladder straps, torque wrench, vacuum pump, and recovery machine power cords',
  'Charge tablet/phone to 80%+ and confirm ServiceTitan sync is current',
  'Review today\'s route in Google Maps — note Lee County bridge traffic on US-41',
]

const vanEndChecklist = [
  'Return unused parts to warehouse bins with part numbers facing out',
  'Log refrigerant cylinder weights on the EPA tracking sheet at the shop',
  'Empty trash and wipe down van interior — no food waste overnight in Florida heat',
  'Report low stock items to Marcus Webb via the #parts Slack channel',
  'Plug in recovery machine and vacuum pump to charge overnight',
  'Submit timesheet and mileage in ServiceTitan before leaving the lot',
]

const chargeSpecs = [
  { refrigerant: 'R-410A', tons: '1.5', factory: '4.0 lb', addPer10ft: '+0.6 oz', method: 'Subcooling 10–12°F' },
  { refrigerant: 'R-410A', tons: '2.0', factory: '5.5 lb', addPer10ft: '+0.6 oz', method: 'Subcooling 10–12°F' },
  { refrigerant: 'R-410A', tons: '3.0', factory: '6.5 lb', addPer10ft: '+0.6 oz', method: 'Subcooling 10–12°F' },
  { refrigerant: 'R-410A', tons: '4.0', factory: '8.0 lb', addPer10ft: '+0.6 oz', method: 'Subcooling 10–12°F' },
  { refrigerant: 'R-22', tons: '2.0', factory: '4.0 lb', addPer10ft: '+1.0 oz', method: 'Superheat 10–15°F' },
  { refrigerant: 'R-22', tons: '3.0', factory: '6.0 lb', addPer10ft: '+1.0 oz', method: 'Superheat 10–15°F' },
  { refrigerant: 'R-22', tons: '4.0', factory: '8.0 lb', addPer10ft: '+1.0 oz', method: 'Superheat 10–15°F' },
]

const deltaTStandards = [
  { condition: 'Cooling (residential)', target: '18–22°F', note: 'Return air vs supply air across coil' },
  { condition: 'Cooling (high humidity)', target: '16–20°F', note: 'Fort Myers design: 93°F DB / 75°F WB outdoor' },
  { condition: 'Heat pump heating', target: '15–25°F', note: 'Verify aux strip staging below 40°F' },
  { condition: 'Gas furnace', target: '40–70°F', note: 'Per manufacturer rise table on nameplate' },
]

const emergencyContacts = [
  { role: 'Main Office / Dispatch', name: 'Sarah Chen', phone: '(239) 555-0102' },
  { role: 'Owner / After-Hours Emergency', name: 'Dave Martinez', phone: '(239) 555-0199' },
  { role: 'Lead Technician', name: 'Mike Reyes', phone: '(239) 555-0103' },
  { role: 'Poison Control (refrigerant exposure)', name: 'National Hotline', phone: '1-800-222-1222' },
  { role: 'Lee County EMS', name: 'Emergency', phone: '911' },
]

const safetyRules = [
  {
    title: 'Electrical — No Exceptions',
    text: 'Always verify zero voltage at the disconnect and contactor before servicing. Fort Myers storm season causes frequent surge damage — inspect for burnt wires before re-energizing.',
  },
  {
    title: 'Refrigerant Handling',
    text: 'Never vent refrigerant. Recover to EPA-certified cylinders, weigh every pound, and log on the tracking sheet. R-22 is for legacy systems only — no topping off without leak repair.',
  },
  {
    title: 'Attic & Roof Work',
    text: 'Attic temperatures exceed 130°F in summer. Limit attic time to 20-minute intervals with hydration breaks. Use harness tie-off on roofs above one story per OSHA requirements.',
  },
  {
    title: 'Customer Property',
    text: 'Do not move customer belongings without permission. Photograph any pre-existing damage near the work area before starting. Report accidental damage to Dave Martinez immediately.',
  },
]

export default function FieldTechnicians() {
  const [openCard, setOpenCard] = useState('pre-dispatch')
  const [completion, setCompletion] = useLocalStorage('field-job-completion', {})

  const toggleStep = (id) => {
    setCompletion((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-4xl tracking-wide text-slate-900">Field Technicians</h1>
        <p className="mt-1 text-slate-500">
          {COMPANY.name} — dispatch, on-site standards, and field reference for {COMPANY.serviceArea}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
                <MapPin className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">Job Dispatch &amp; Arrival</h2>
            </div>
            <div className="space-y-3">
              {dispatchCards.map((card) => (
                <div key={card.id} className="rounded-xl border border-[#e2e8f0] bg-slate-50/50">
                  <button
                    type="button"
                    onClick={() => setOpenCard(openCard === card.id ? null : card.id)}
                    className="flex w-full items-center justify-between p-4 text-left"
                  >
                    <span className="text-sm font-semibold text-slate-800">{card.title}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-400 transition ${openCard === card.id ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {openCard === card.id && (
                    <ul className="space-y-2 border-t border-slate-200 px-4 py-3">
                      {card.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-600">
                <ClipboardCheck className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">On-Site Protocol</h2>
            </div>
            <ol className="space-y-3">
              {onSiteProtocol.map((step, i) => (
                <li key={step} className="flex gap-3 text-sm text-slate-600">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="pt-0.5 leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Job Completion Steps</h2>
              <span className="text-xs text-slate-400">Progress saved locally</span>
            </div>
            <div className="space-y-2">
              {jobCompletionSteps.map((step) => (
                <label
                  key={step.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition ${
                    completion[step.id]
                      ? 'border-emerald-200 bg-emerald-50/50'
                      : 'border-slate-100 bg-slate-50/50 hover:border-slate-200'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={!!completion[step.id]}
                    onChange={() => toggleStep(step.id)}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span
                    className={`text-sm ${completion[step.id] ? 'text-emerald-800 line-through' : 'text-slate-700'}`}
                  >
                    {step.label}
                  </span>
                </label>
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-xl bg-amber-50 p-2.5 text-amber-600">
                <Truck className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">Van Standards</h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
                  Daily Start (Before First Job)
                </h3>
                <ul className="space-y-2">
                  {vanStartChecklist.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
                  End of Day (Return to Shop)
                </h3>
                <ul className="space-y-2">
                  {vanEndChecklist.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="space-y-3 lg:hidden">
            <h2 className="text-lg font-bold text-slate-900">Safety Rules</h2>
            {safetyRules.map((rule) => (
              <div
                key={rule.title}
                className="rounded-xl border-2 border-red-200 bg-red-50 p-4"
              >
                <div className="flex items-start gap-2">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                  <div>
                    <h3 className="text-sm font-bold text-red-900">{rule.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-red-800">{rule.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </section>
        </div>

        <aside className="space-y-6">
          <div className="rounded-xl border border-[#e2e8f0] bg-white p-5 shadow-sm lg:sticky lg:top-6">
            <h2 className="mb-4 text-lg font-bold text-slate-900">Quick Reference Panel</h2>

            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Refrigerant Charge Specs
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-500">
                    <th className="pb-2 pr-2 font-medium">Ref</th>
                    <th className="pb-2 pr-2 font-medium">Tons</th>
                    <th className="pb-2 pr-2 font-medium">Factory</th>
                    <th className="pb-2 pr-2 font-medium">+10ft</th>
                    <th className="pb-2 font-medium">Method</th>
                  </tr>
                </thead>
                <tbody className="text-slate-700">
                  {chargeSpecs.map((row) => (
                    <tr key={`${row.refrigerant}-${row.tons}`} className="border-b border-slate-50">
                      <td className="py-1.5 pr-2 font-medium">{row.refrigerant}</td>
                      <td className="py-1.5 pr-2">{row.tons}</td>
                      <td className="py-1.5 pr-2">{row.factory}</td>
                      <td className="py-1.5 pr-2">{row.addPer10ft}</td>
                      <td className="py-1.5">{row.method}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="mb-2 mt-5 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Delta-T Standards
            </h3>
            <div className="space-y-2">
              {deltaTStandards.map((row) => (
                <div key={row.condition} className="rounded-lg bg-slate-50 px-3 py-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-700">{row.condition}</span>
                    <span className="text-xs font-bold text-blue-600">{row.target}</span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">{row.note}</p>
                </div>
              ))}
            </div>

            <h3 className="mb-2 mt-5 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Emergency Contacts
            </h3>
            <div className="space-y-2">
              {emergencyContacts.map((contact) => (
                <div
                  key={contact.phone}
                  className="flex items-center justify-between gap-2 rounded-lg border border-slate-100 px-3 py-2"
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium text-slate-700">{contact.name}</p>
                    <p className="text-xs text-slate-500">{contact.role}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <a
                      href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`}
                      className="text-xs font-semibold text-blue-600 hover:underline"
                    >
                      {contact.phone}
                    </a>
                    <CopyButton text={contact.phone} />
                  </div>
                </div>
              ))}
            </div>

            <h3 className="mb-3 mt-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <Shield className="h-3.5 w-3.5" /> Safety Rules
            </h3>
            <div className="hidden space-y-3 lg:block">
              {safetyRules.map((rule) => (
                <div
                  key={rule.title}
                  className="rounded-xl border-2 border-red-200 bg-red-50 p-3"
                >
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-600" />
                    <div>
                      <h4 className="text-xs font-bold text-red-900">{rule.title}</h4>
                      <p className="mt-1 text-xs leading-relaxed text-red-800">{rule.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      <AiCTA />
    </div>
  )
}
