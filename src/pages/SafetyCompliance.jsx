import { useState } from 'react'
import {
  ChevronDown,
  AlertTriangle,
  Shield,
  Lock,
  Droplets,
  HardHat,
  Flame,
  Siren,
} from 'lucide-react'
import AiCTA from '../components/AiCTA'
import { COMPANY } from '../constants'

const priorityMatrix = [
  {
    hazard: 'Live electrical contact / arc flash',
    level: 'CRITICAL',
    action: 'LOTO all sources, verify zero voltage, PPE rated for voltage class',
    color: 'bg-red-100 text-red-800 border-red-200',
    badge: 'bg-red-600 text-white',
  },
  {
    hazard: 'Refrigerant venting or cylinder rupture',
    level: 'CRITICAL',
    action: 'Stop work, evacuate area, recover per EPA 608 — never vent to atmosphere',
    color: 'bg-red-100 text-red-800 border-red-200',
    badge: 'bg-red-600 text-white',
  },
  {
    hazard: 'Gas leak (natural gas / propane)',
    level: 'CRITICAL',
    action: 'Do not operate switches, evacuate, call 911 and Dave Martinez from safe distance',
    color: 'bg-red-100 text-red-800 border-red-200',
    badge: 'bg-red-600 text-white',
  },
  {
    hazard: 'Fall from ladder or roof (6+ ft)',
    level: 'HIGH',
    action: 'Use 3-point contact, tie-off above one story, inspect ladder before climb',
    color: 'bg-amber-100 text-amber-800 border-amber-200',
    badge: 'bg-amber-600 text-white',
  },
  {
    hazard: 'Heat exhaustion / attic exposure',
    level: 'HIGH',
    action: '20-minute max attic intervals, hydration every 15 min, buddy system June–September',
    color: 'bg-amber-100 text-amber-800 border-amber-200',
    badge: 'bg-amber-600 text-white',
  },
  {
    hazard: 'Improper brazing (fire / CO)',
    level: 'HIGH',
    action: 'Fire extinguisher within 10 ft, nitrogen purge, combustible clearance per NFPA 51B',
    color: 'bg-amber-100 text-amber-800 border-amber-200',
    badge: 'bg-amber-600 text-white',
  },
  {
    hazard: 'Incomplete job documentation',
    level: 'MEDIUM',
    action: 'Log refrigerant, photos, and LOTO confirmation in ServiceTitan before leaving site',
    color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    badge: 'bg-yellow-600 text-white',
  },
  {
    hazard: 'PPE non-compliance on residential call',
    level: 'MEDIUM',
    action: 'Safety glasses and gloves mandatory when panels open; steel-toe on roof work',
    color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    badge: 'bg-yellow-600 text-white',
  },
]

const lotoSteps = [
  'Notify the customer and any crew on site that equipment will be locked out for service.',
  'Identify all energy sources: electrical disconnect, gas valve, condensate pump, and thermostat.',
  'Shut off each source using the correct isolation point — never rely on the thermostat alone.',
  'Apply Cool Breeze LOTO hasp and padlock to the disconnect. Only the servicing tech holds the key.',
  'Attach a dated tag with tech name, reason for lockout, and expected completion time.',
  'Verify zero energy: test voltage at contactor, confirm gas valve closed, bleed residual pressure.',
  'Perform the service work. Do not remove locks until all personnel are clear of the equipment.',
  'Remove lock and tag, restore power, and test every mode before leaving the customer site.',
]

const ppeRequirements = [
  { jobType: 'Residential AC service', eyes: 'Safety glasses', hands: 'Nitrile gloves', feet: 'Closed-toe boots', other: 'Hearing protection if compressor running' },
  { jobType: 'Rooftop / commercial RTU', eyes: 'Safety glasses + face shield for brazing', hands: 'Leather gloves', feet: 'Steel-toe boots', other: 'Harness tie-off above 6 ft' },
  { jobType: 'Attic coil / plenum work', eyes: 'Safety glasses', hands: 'Cut-resistant gloves', feet: 'Closed-toe boots', other: 'Knee pads, headlamp, respirator if mold present' },
  { jobType: 'Refrigerant recovery', eyes: 'Safety glasses', hands: 'Refrigerant-rated gloves', feet: 'Closed-toe boots', other: 'No open flames within 20 ft of cylinders' },
  { jobType: 'Gas furnace service', eyes: 'Safety glasses', hands: 'Insulated gloves for electrical', feet: 'Closed-toe boots', other: 'Combustible gas detector on every call' },
]

const ladderRoofSafety = [
  'Inspect ladder before every climb: rungs secure, feet level, no cracks or bent rails.',
  'Maintain 3-point contact at all times. Never carry tools in hands while climbing — use a tool belt or hoist.',
  'Set extension ladder at 75° angle (1 ft out for every 4 ft of height). Use leg levelers on sloped Florida lots.',
  'Roof work above one story requires OSHA-approved harness and anchor point — no exceptions in Lee County.',
  'Stay off roofs during lightning within 10 miles or sustained winds above 25 mph (common during SWFL afternoon storms).',
  'Use walk boards on tile roofs; distribute weight to avoid cracking. Photograph any pre-existing roof damage.',
  'Never step on wet tile, metal flashing, or unmarked skylights. Mark safe paths with chalk if needed.',
]

const emergencyProcedures = [
  {
    id: 'tech-injured',
    title: 'Technician Injured On Site',
    icon: Siren,
    steps: [
      'Call 911 immediately for any head injury, electrical burn, fall from height, or loss of consciousness.',
      'Do not move the injured person unless there is immediate danger (fire, gas leak, collapsing structure).',
      'Administer first aid only within your training. Cool Breeze first aid kits are in every van rear compartment.',
      'Notify Dave Martinez at (239) 555-0199 and Sarah Chen at dispatch. Document the incident before end of shift.',
      'Preserve the scene: do not alter equipment state until OSHA review if hospitalization occurs.',
      'Complete the Cool Breeze Incident Report Form within 24 hours and submit to Sarah Chen.',
    ],
  },
  {
    id: 'gas-leak',
    title: 'Suspected Gas Leak',
    icon: Flame,
    steps: [
      'Do NOT operate light switches, thermostats, or any electrical device near the suspected leak.',
      'Evacuate all occupants to a safe distance (minimum 100 ft upwind). Account for all crew members.',
      'Call 911 and Florida Public Utilities emergency line. Then call Dave Martinez from outside the structure.',
      'If safe and trained, shut off the gas supply at the meter or appliance valve using a non-sparking wrench.',
      'Ventilate only if instructed by fire department — do not open windows if gas concentration is unknown.',
      'Do not re-enter until cleared by fire department and gas utility. Tag the furnace out of service in ServiceTitan.',
    ],
  },
  {
    id: 'property-damaged',
    title: 'Customer Property Damaged',
    icon: AlertTriangle,
    steps: [
      'Stop work immediately and secure the area to prevent further damage (shut off water, gas, or power if relevant).',
      'Photograph the damage from multiple angles including surrounding undamaged areas for context.',
      'Inform the homeowner honestly and calmly. Do not admit legal liability — state facts only.',
      'Call Dave Martinez within 15 minutes. Cool Breeze carries $2M general liability through Florida Peninsula Insurance.',
      'Complete a Property Damage Report in ServiceTitan with photos, witness names, and a written timeline.',
      'Do not repair or cover damage without Dave Martinez approval. Our adjuster will contact the homeowner within 48 hours.',
    ],
  },
]

export default function SafetyCompliance() {
  const [openEmergency, setOpenEmergency] = useState('tech-injured')

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-4xl tracking-wide text-slate-900">Safety &amp; Compliance</h1>
        <p className="mt-1 text-slate-500">
          {COMPANY.name} — mandatory safety protocols for all field and office personnel in {COMPANY.serviceArea}
        </p>
      </div>

      <div className="mb-6 rounded-xl border-2 border-slate-300 bg-slate-900 p-5 text-white shadow-sm">
        <div className="flex items-start gap-3">
          <Shield className="mt-0.5 h-6 w-6 shrink-0 text-red-400" />
          <div>
            <p className="font-display text-xl tracking-wide">Safety Is Non-Negotiable</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Every Cool Breeze technician is authorized to stop work if conditions are unsafe. No job deadline,
              customer pressure, or summer surge volume overrides LOTO, PPE, or EPA refrigerant requirements.
              Violations result in immediate removal from the job site and disciplinary action per HR policy.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <section className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-xl bg-red-50 p-2.5 text-red-600">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">Safety Priority Matrix</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="pb-3 pr-4 font-semibold">Hazard</th>
                  <th className="pb-3 pr-4 font-semibold">Priority</th>
                  <th className="pb-3 font-semibold">Required Action</th>
                </tr>
              </thead>
              <tbody>
                {priorityMatrix.map((row) => (
                  <tr key={row.hazard} className={`border-b border-slate-100 ${row.color}`}>
                    <td className="py-3 pr-4 font-medium">{row.hazard}</td>
                    <td className="py-3 pr-4">
                      <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${row.badge}`}>
                        {row.level}
                      </span>
                    </td>
                    <td className="py-3 leading-relaxed">{row.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-xl bg-red-50 p-2.5 text-red-600">
              <Lock className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">Lockout / Tagout (LOTO)</h2>
          </div>

          <div className="mb-5 rounded-xl border-2 border-red-300 bg-red-50 p-4">
            <div className="flex items-start gap-2">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              <div>
                <p className="text-sm font-bold text-red-900">Zero-Tolerance Policy</p>
                <p className="mt-1 text-sm leading-relaxed text-red-800">
                  Servicing energized HVAC equipment without verified lockout is grounds for immediate termination.
                  This includes &quot;quick checks&quot; on contactors, capacitors, or refrigerant valves while power is live.
                  Fort Myers storm-damaged units frequently have compromised wiring — assume live until proven dead.
                </p>
              </div>
            </div>
          </div>

          <ol className="space-y-3">
            {lotoSteps.map((step, i) => (
              <li key={step} className="flex gap-3 text-sm text-slate-700">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white">
                  {i + 1}
                </span>
                <span className="pt-1 leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-xl bg-cyan-50 p-2.5 text-cyan-600">
              <Droplets className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">Refrigerant Handling</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-5">
              <h3 className="text-base font-bold text-blue-900">R-410A (Puron)</h3>
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-blue-600">Current standard — all new installs</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                  Operating pressure ~400 PSI — use R-410A-rated hoses and manifold gauges only (1/4&quot; fittings)
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                  Charge by subcooling (10–12°F on TXV systems). Never blend with any other refrigerant.
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                  Recover to vacuum before opening system. Log every pound on the EPA tracking sheet.
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                  Store cylinders upright, capped, below 125°F — never in a closed van cab in Fort Myers summer heat.
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                  Return used cylinders to Gulf Coast Refrigerants on Metro Parkway. Do not leave on customer property.
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-5">
              <h3 className="text-base font-bold text-amber-900">R-22 (Freon — Legacy Systems)</h3>
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-amber-600">Phase-out refrigerant — service only</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                  EPA 608 certification required. No new R-22 systems may be installed in Florida.
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                  Leak repair mandatory before adding refrigerant (EPA Section 608 leak rate rules).
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                  Charge by superheat (10–15°F on fixed-orifice). Stock is limited — get Dave Martinez approval for purchases over 10 lb.
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                  Never use R-410A equipment (hoses, scales) with R-22 — cross-contamination destroys recovery machines.
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                  Advise customers on R-22 systems over 15 years old that replacement is more cost-effective than repeated recharges.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-600">
              <HardHat className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">PPE Requirements by Job Type</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="pb-3 pr-4 font-semibold">Job Type</th>
                  <th className="pb-3 pr-4 font-semibold">Eye Protection</th>
                  <th className="pb-3 pr-4 font-semibold">Hand Protection</th>
                  <th className="pb-3 pr-4 font-semibold">Foot Protection</th>
                  <th className="pb-3 font-semibold">Additional</th>
                </tr>
              </thead>
              <tbody className="text-slate-700">
                {ppeRequirements.map((row) => (
                  <tr key={row.jobType} className="border-b border-slate-100">
                    <td className="py-3 pr-4 font-medium">{row.jobType}</td>
                    <td className="py-3 pr-4">{row.eyes}</td>
                    <td className="py-3 pr-4">{row.hands}</td>
                    <td className="py-3 pr-4">{row.feet}</td>
                    <td className="py-3">{row.other}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-bold text-slate-900">Ladder &amp; Roof Safety</h2>
            <ul className="space-y-2">
              {ladderRoofSafety.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-xl border-2 border-amber-300 bg-amber-50 p-6 shadow-sm">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
              <div>
                <h2 className="text-lg font-bold text-amber-900">Heat &amp; Attic Safety</h2>
                <p className="mt-3 text-sm leading-relaxed text-amber-800">
                  Attic temperatures in Fort Myers regularly exceed 130°F (54°C) from May through September.
                  Heat-related illness is the #1 preventable injury for Cool Breeze field techs.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-amber-800">
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                    Limit continuous attic work to 20 minutes, then take a 10-minute hydration break in conditioned space
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                    Carry minimum 64 oz water per tech per day — refill at every stop during summer surge
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                    Schedule attic-heavy jobs before 10 AM when possible; reschedule if heat index exceeds 105°F
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                    Know the signs: dizziness, nausea, confusion, cessation of sweating — call 911 and move to shade immediately
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                    Buddy system required for attic work June 1 – September 30 — no solo attic entries
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        <section className="rounded-xl border border-[#e2e8f0] bg-white shadow-sm">
          <div className="border-b border-slate-100 p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-red-50 p-2.5 text-red-600">
                <Siren className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">Emergency Procedures</h2>
            </div>
          </div>
          {emergencyProcedures.map((proc) => {
            const Icon = proc.icon
            return (
              <div key={proc.id} className="border-b border-slate-100 last:border-0">
                <button
                  type="button"
                  onClick={() => setOpenEmergency(openEmergency === proc.id ? null : proc.id)}
                  className="flex w-full items-center justify-between p-4 text-left transition hover:bg-slate-50"
                >
                  <span className="flex items-center gap-3 text-sm font-semibold text-slate-800">
                    <Icon className="h-4 w-4 text-red-500" />
                    {proc.title}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-400 transition ${openEmergency === proc.id ? 'rotate-180' : ''}`}
                  />
                </button>
                {openEmergency === proc.id && (
                  <ol className="space-y-2 px-4 pb-4 pl-11">
                    {proc.steps.map((step, i) => (
                      <li key={step} className="flex gap-2 text-sm leading-relaxed text-slate-600">
                        <span className="font-semibold text-red-600">{i + 1}.</span>
                        {step}
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            )
          })}
        </section>
      </div>

      <AiCTA />
    </div>
  )
}
