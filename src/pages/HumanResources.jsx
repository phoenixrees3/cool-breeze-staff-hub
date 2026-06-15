import { useState } from 'react'
import {
  ChevronDown,
  UserPlus,
  FileText,
  Award,
  AlertCircle,
  CheckCircle2,
  Circle,
} from 'lucide-react'
import AiCTA from '../components/AiCTA'
import { COMPANY } from '../constants'

const hiringSteps = [
  {
    step: 1,
    title: 'Application & Screening',
    description:
      'Applications received via Indeed or employee referral. Sarah Chen reviews resumes within 48 hours. Minimum requirements: valid FL driver\'s license, clean driving record, and willingness to obtain EPA 608 within 90 days.',
    status: 'active',
  },
  {
    step: 2,
    title: 'Technical Interview',
    description:
      '45-minute interview with Mike Reyes covering basic HVAC theory, electrical safety, refrigerant handling, and a hands-on brazing or wiring assessment at the shop on Metro Parkway.',
    status: 'active',
  },
  {
    step: 3,
    title: 'Background & Driving Check',
    description:
      'Background check via Checkr and MVR report required before offer. Customer-facing techs must pass Lee County drug screening. Results reviewed by Dave Martinez.',
    status: 'pending',
  },
  {
    step: 4,
    title: 'Offer & Onboarding',
    description:
      'Written offer includes starting wage, van assignment, uniform allowance, and 90-day probation period. Day-one onboarding packet covers PPE, ServiceTitan login, and OSHA 10 enrollment.',
    status: 'pending',
  },
]

const policyItems = [
  {
    id: 'pto',
    title: 'Paid Time Off (PTO)',
    content: [
      'Full-time technicians accrue PTO at 1.25 days per month (15 days/year) after completing 90-day probation.',
      'PTO requests submitted in Gusto at least 2 weeks in advance. Summer blackout dates: July 1–15 (peak cooling season) — exceptions require Dave Martinez approval.',
      'Unused PTO rolls over up to 5 days; payout above 5 days at year-end per Florida policy.',
      'Sick leave: 5 paid sick days annually, no rollover. Call Sarah Chen before 7:00 AM if calling out.',
    ],
  },
  {
    id: 'dress',
    title: 'Dress Code',
    content: [
      'Cool Breeze branded polo or company T-shirt required on all customer-facing jobs. Pants: khaki, navy, or black work pants — no shorts on residential calls.',
      'Steel-toe boots required when working on rooftops, commercial sites, or warehouse areas. Boot allowance: $150/year reimbursed with receipt.',
      'Company hats permitted; no personal logos or political messaging on any visible clothing.',
      'PPE (safety glasses, gloves) must be worn during active repair work regardless of temperature.',
    ],
  },
  {
    id: 'phone',
    title: 'Phone & Device Policy',
    content: [
      'Company-issued tablets and phones are for ServiceTitan, GPS, and customer communication only during work hours.',
      'Personal phone use limited to breaks and lunch. No texting or calls while on a customer\'s roof or ladder.',
      'Hands-free only while driving company vans — Florida law enforced. Violations are grounds for written warning.',
      'Do not post customer addresses, equipment photos, or job details on personal social media.',
    ],
  },
]

const reviewSchedule = [
  { role: 'Apprentice Technician', frequency: 'Every 90 days', reviewer: 'Mike Reyes', nextDate: 'Jul 15, 2026' },
  { role: 'Technician', frequency: 'Semi-annual', reviewer: 'Mike Reyes', nextDate: 'Aug 1, 2026' },
  { role: 'Senior Technician', frequency: 'Annual', reviewer: 'Dave Martinez', nextDate: 'Jan 10, 2027' },
  { role: 'Lead Technician', frequency: 'Annual', reviewer: 'Dave Martinez', nextDate: 'Mar 1, 2027' },
  { role: 'Office / CS Staff', frequency: 'Annual', reviewer: 'Sarah Chen', nextDate: 'Nov 1, 2026' },
]

const certifications = [
  { cert: 'EPA Section 608', required: 'All field techs', renewal: 'Lifetime', tyler: true, kevin: false, james: true, mike: true },
  { cert: 'NATE Certification', required: 'Senior+ techs', renewal: '5 years', tyler: false, kevin: false, james: true, mike: true },
  { cert: 'OSHA 10-Hour', required: 'All employees', renewal: 'None', tyler: true, kevin: true, james: true, mike: true },
  { cert: 'FL Contractor License', required: 'Install leads only', renewal: 'Biennial', tyler: false, kevin: false, james: false, mike: false },
  { cert: 'Forklift / Warehouse', required: 'Warehouse staff', renewal: '3 years', tyler: false, kevin: false, james: false, mike: false },
]

const disciplinarySteps = [
  {
    step: 1,
    title: 'Verbal Coaching',
    description:
      'Documented conversation with direct supervisor. Used for first-time minor infractions: tardiness, incomplete job notes, missed boot covers.',
    example: 'Example: Arriving 15+ minutes late without prior notice',
  },
  {
    step: 2,
    title: 'Written Warning',
    description:
      'Formal written warning signed by employee and Dave Martinez, filed in personnel record. Triggers 90-day probationary watch period.',
    example: 'Example: Repeat tardiness or failure to complete EPA refrigerant log',
  },
  {
    step: 3,
    title: 'Final Written Warning',
    description:
      'Final notice before termination. Mandatory meeting with Dave Martinez. May include suspension without pay for safety violations.',
    example: 'Example: Skipping LOTO procedure or customer complaint escalation',
  },
  {
    step: 4,
    title: 'Termination',
    description:
      'Immediate termination for gross misconduct: refrigerant venting, theft, intoxication on the job, or assault. Otherwise, separation after failed final warning period.',
    example: 'Example: Venting R-410A or falsifying timesheet hours',
  },
]

function CertStatus({ active }) {
  return active ? (
    <CheckCircle2 className="mx-auto h-4 w-4 text-emerald-500" />
  ) : (
    <Circle className="mx-auto h-4 w-4 text-slate-300" />
  )
}

export default function HumanResources() {
  const [openPolicy, setOpenPolicy] = useState('pto')

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-4xl tracking-wide text-slate-900">Human Resources</h1>
        <p className="mt-1 text-slate-500">
          {COMPANY.name} — hiring, policies, certifications, and performance for Fort Myers team
        </p>
      </div>

      <section className="mb-6 rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-violet-50 p-2.5 text-violet-600">
            <UserPlus className="h-5 w-5" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">Hiring Pipeline</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {hiringSteps.map((item, i) => (
            <div key={item.step} className="relative">
              {i < hiringSteps.length - 1 && (
                <div className="absolute right-0 top-6 hidden h-0.5 w-full translate-x-1/2 bg-slate-200 lg:block" />
              )}
              <div className="rounded-xl border border-[#e2e8f0] bg-slate-50/50 p-4">
                <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-violet-600 text-sm font-bold text-white">
                  {item.step}
                </div>
                <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{item.description}</p>
                <span
                  className={`mt-3 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
                    item.status === 'active'
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {item.status === 'active' ? 'Active' : 'Awaiting candidate'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-6 rounded-xl border border-[#e2e8f0] bg-white shadow-sm">
        <div className="flex items-center gap-3 border-b border-slate-100 p-6 pb-4">
          <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
            <FileText className="h-5 w-5" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">Employee Policies</h2>
        </div>
        {policyItems.map((policy) => (
          <div key={policy.id} className="border-b border-slate-100 last:border-0">
            <button
              type="button"
              onClick={() => setOpenPolicy(openPolicy === policy.id ? null : policy.id)}
              className="flex w-full items-center justify-between p-4 text-left text-sm font-medium text-slate-800 transition hover:bg-slate-50"
            >
              {policy.title}
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-slate-400 transition ${openPolicy === policy.id ? 'rotate-180' : ''}`}
              />
            </button>
            {openPolicy === policy.id && (
              <ul className="space-y-2 px-4 pb-4">
                {policy.content.map((line) => (
                  <li key={line} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                    {line}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </section>

      <div className="mb-6 grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-slate-900">Performance Review Schedule</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-xs text-slate-500">
                  <th className="pb-3 pr-4 font-medium">Role</th>
                  <th className="pb-3 pr-4 font-medium">Frequency</th>
                  <th className="pb-3 pr-4 font-medium">Reviewer</th>
                  <th className="pb-3 font-medium">Next Review</th>
                </tr>
              </thead>
              <tbody className="text-slate-700">
                {reviewSchedule.map((row) => (
                  <tr key={row.role} className="border-b border-slate-50">
                    <td className="py-3 pr-4 font-medium">{row.role}</td>
                    <td className="py-3 pr-4">{row.frequency}</td>
                    <td className="py-3 pr-4">{row.reviewer}</td>
                    <td className="py-3 text-blue-600">{row.nextDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-xl bg-amber-50 p-2.5 text-amber-600">
              <Award className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">Required Certifications Tracker</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-xs text-slate-500">
                  <th className="pb-3 pr-3 font-medium">Certification</th>
                  <th className="pb-3 pr-3 font-medium">Required For</th>
                  <th className="pb-3 pr-3 text-center font-medium">Tyler</th>
                  <th className="pb-3 pr-3 text-center font-medium">Kevin</th>
                  <th className="pb-3 pr-3 text-center font-medium">James</th>
                  <th className="pb-3 text-center font-medium">Mike</th>
                </tr>
              </thead>
              <tbody className="text-slate-700">
                {certifications.map((row) => (
                  <tr key={row.cert} className="border-b border-slate-50">
                    <td className="py-2.5 pr-3">
                      <p className="font-medium">{row.cert}</p>
                      <p className="text-xs text-slate-500">Renewal: {row.renewal}</p>
                    </td>
                    <td className="py-2.5 pr-3 text-xs">{row.required}</td>
                    <td className="py-2.5 pr-3"><CertStatus active={row.tyler} /></td>
                    <td className="py-2.5 pr-3"><CertStatus active={row.kevin} /></td>
                    <td className="py-2.5 pr-3"><CertStatus active={row.james} /></td>
                    <td className="py-2.5"><CertStatus active={row.mike} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <section className="mb-6 rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-red-50 p-2.5 text-red-600">
            <AlertCircle className="h-5 w-5" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">Disciplinary Process</h2>
        </div>
        <div className="relative space-y-0">
          {disciplinarySteps.map((item, i) => (
            <div key={item.step} className="relative flex gap-4 pb-8 last:pb-0">
              {i < disciplinarySteps.length - 1 && (
                <div className="absolute left-4 top-8 h-full w-0.5 bg-slate-200" />
              )}
              <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-600 text-sm font-bold text-white">
                {item.step}
              </div>
              <div className="flex-1 rounded-xl border border-[#e2e8f0] bg-slate-50/50 p-4">
                <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.description}</p>
                <p className="mt-2 text-xs italic text-slate-500">{item.example}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <AiCTA />
    </div>
  )
}
