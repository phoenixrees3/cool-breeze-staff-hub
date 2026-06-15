import {
  Receipt,
  DollarSign,
  TrendingUp,
  CreditCard,
  Banknote,
  Smartphone,
  Building,
  FileCheck,
} from 'lucide-react'
import AiCTA from '../components/AiCTA'
import CopyButton from '../components/CopyButton'
import { COMPANY } from '../constants'

const invoicingSteps = [
  'Complete the job in ServiceTitan with all parts, labor hours, and trip charge codes applied correctly.',
  'Attach before/after photos and the signed work authorization or estimate approval to the invoice.',
  'Verify customer name, service address, and email on file match the job location in Lee or Collier County.',
  'Apply any active maintenance plan discounts (Cool Breeze Comfort Club: 15% off repairs, free diagnostic).',
  'Review line items with the customer on-site when possible — explain parts vs. labor breakdown.',
  'Process payment in ServiceTitan (card, check, or financing) or mark "Invoice Sent" for net-30 commercial accounts.',
  'Email the invoice PDF automatically via ServiceTitan; confirm delivery in the sent folder.',
  'Flag warranty or callback jobs with the appropriate $0 invoice code and link to the original job number.',
]

const followUpSchedule = [
  { day: 'Same day', action: 'Invoice emailed upon job completion', owner: 'Technician / Auto' },
  { day: 'Day 3', action: 'Payment reminder text if balance unpaid', owner: 'ServiceTitan Auto' },
  { day: 'Day 7', action: 'Phone follow-up for balances over $500', owner: 'Sarah Chen' },
  { day: 'Day 14', action: 'Second email with payment link and late notice', owner: 'ServiceTitan Auto' },
  { day: 'Day 30', action: 'Final notice before collections referral', owner: 'Dave Martinez' },
  { day: 'Day 45+', action: 'Submit to collections agency (if approved)', owner: 'Dave Martinez' },
]

const pricingGuide = [
  { service: 'Diagnostic / Trip Charge', residential: '$89', commercial: '$125', notes: 'Waived with repair over $250' },
  { service: 'AC Tune-Up (Cooling Season)', residential: '$129', commercial: '$189', notes: 'Includes coil clean, amp draw, drain flush' },
  { service: 'Capacitor Replacement', residential: '$285–$345', commercial: '$325–$395', notes: 'Parts + 1 hr labor' },
  { service: 'Contactor Replacement', residential: '$265–$315', commercial: '$295–$355', notes: 'Parts + 1 hr labor' },
  { service: 'Refrigerant Recharge (R-410A)', residential: '$95/lb', commercial: '$95/lb', notes: 'Plus leak search if low' },
  { service: 'Refrigerant Recharge (R-22)', residential: '$165/lb', commercial: '$165/lb', notes: 'Legacy systems only' },
  { service: 'Drain Line Clear / Wet Switch', residential: '$175–$225', commercial: '$225–$275', notes: 'Includes pan tablet' },
  { service: '2-Ton AC Install (14 SEER2)', residential: '$5,800–$7,200', commercial: 'Quote', notes: 'Permit fees separate' },
  { service: 'Thermostat Install (Smart)', residential: '$275–$395', commercial: '$325–$450', notes: 'Customer-supplied stat: $175 labor' },
  { service: 'Duct Cleaning (Whole Home)', residential: '$449–$649', commercial: 'Quote', notes: 'NADCA-standard process' },
]

const reimbursableExpenses = [
  'Fuel for company van (company card only — no personal reimbursement)',
  'Approved parts purchased emergency after-hours with dispatch authorization',
  'Steel-toe boots up to $150/year with receipt',
  'EPA 608 and NATE exam fees (passed on first attempt)',
  'Tolls on I-75 Alligator Alley for Collier County jobs',
  'Parking fees at commercial properties and hospitals',
]

const nonReimbursableExpenses = [
  'Personal meals and snacks during the workday',
  'Traffic tickets, parking violations, or toll violations (personal vehicle)',
  'Tools not on the approved Cool Breeze tool list',
  'Cell phone plans (company phones provided to field techs)',
  'Uniform items beyond annual allowance',
  'Failed certification exam retakes',
]

const payrollSchedule = [
  { period: 'Jun 2 – Jun 15, 2026', payDate: 'Jun 20, 2026', type: 'Bi-weekly' },
  { period: 'Jun 16 – Jun 29, 2026', payDate: 'Jul 3, 2026', type: 'Bi-weekly' },
  { period: 'Jun 30 – Jul 13, 2026', payDate: 'Jul 17, 2026', type: 'Bi-weekly' },
  { period: 'Jul 14 – Jul 27, 2026', payDate: 'Jul 31, 2026', type: 'Bi-weekly' },
]

const monthlyTargets = [
  { label: 'Revenue Target', value: '$142,000', icon: DollarSign, color: 'text-blue-600 bg-blue-50' },
  { label: 'Gross Margin', value: '52%', icon: TrendingUp, color: 'text-emerald-600 bg-emerald-50' },
  { label: 'Collection Rate', value: '96%', icon: Receipt, color: 'text-violet-600 bg-violet-50' },
  { label: 'Avg Ticket', value: '$387', icon: FileCheck, color: 'text-amber-600 bg-amber-50' },
]

const paymentMethods = [
  {
    name: 'Credit / Debit Card',
    description: 'Visa, Mastercard, Amex, Discover — processed in ServiceTitan on-site',
    icon: CreditCard,
    color: 'bg-blue-50 text-blue-600',
  },
  {
    name: 'Check',
    description: 'Payable to Cool Breeze HVAC LLC. No personal checks over $2,500.',
    icon: Banknote,
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    name: 'Financing',
    description: 'Wells Fargo HVAC financing — 0% for 12 months on installs over $3,500',
    icon: Building,
    color: 'bg-violet-50 text-violet-600',
  },
  {
    name: 'ACH / Bank Transfer',
    description: 'Commercial accounts and property managers — net-30 terms with approved credit app',
    icon: Smartphone,
    color: 'bg-amber-50 text-amber-600',
  },
]

export default function FinanceAccounting() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-4xl tracking-wide text-slate-900">Finance &amp; Accounting</h1>
        <p className="mt-1 text-slate-500">
          {COMPANY.name} — invoicing, pricing, payroll, and payment policies for {COMPANY.location}
        </p>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {monthlyTargets.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-[#e2e8f0] bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">{kpi.label}</p>
                <p className="mt-1 text-2xl font-bold text-slate-900">{kpi.value}</p>
                <p className="mt-1 text-xs text-slate-400">June 2026 target</p>
              </div>
              <div className={`rounded-xl p-3 ${kpi.color}`}>
                <kpi.icon className="h-5 w-5" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mb-6 grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-slate-900">Invoicing Process</h2>
          <ol className="space-y-3">
            {invoicingSteps.map((step, i) => (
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
          <h2 className="mb-4 text-lg font-bold text-slate-900">Invoice Follow-Up Schedule</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-xs text-slate-500">
                  <th className="pb-3 pr-4 font-medium">Timeline</th>
                  <th className="pb-3 pr-4 font-medium">Action</th>
                  <th className="pb-3 font-medium">Owner</th>
                </tr>
              </thead>
              <tbody className="text-slate-700">
                {followUpSchedule.map((row) => (
                  <tr key={row.day} className="border-b border-slate-50">
                    <td className="py-2.5 pr-4 font-medium text-blue-600">{row.day}</td>
                    <td className="py-2.5 pr-4">{row.action}</td>
                    <td className="py-2.5 text-slate-500">{row.owner}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <section className="mb-6 rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">Service Pricing Guide</h2>
          <CopyButton text={pricingGuide.map((r) => `${r.service}: ${r.residential}`).join('\n')} />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-xs text-slate-500">
                <th className="pb-3 pr-4 font-medium">Service</th>
                <th className="pb-3 pr-4 font-medium">Residential</th>
                <th className="pb-3 pr-4 font-medium">Commercial</th>
                <th className="pb-3 font-medium">Notes</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              {pricingGuide.map((row) => (
                <tr key={row.service} className="border-b border-slate-50">
                  <td className="py-3 pr-4 font-medium">{row.service}</td>
                  <td className="py-3 pr-4">{row.residential}</td>
                  <td className="py-3 pr-4">{row.commercial}</td>
                  <td className="py-3 text-xs text-slate-500">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-slate-500">
          All prices include standard labor rates. After-hours emergency (6 PM–7 AM) adds a $75 surcharge.
          Hurricane season standby rates apply per the commercial contract addendum.
        </p>
      </section>

      <section className="mb-6 rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-bold text-slate-900">Expense Policy</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Reimbursable
            </h3>
            <ul className="space-y-2">
              {reimbursableExpenses.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-red-700">
              <span className="h-2 w-2 rounded-full bg-red-500" />
              Non-Reimbursable
            </h3>
            <ul className="space-y-2">
              {nonReimbursableExpenses.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-4 rounded-lg bg-slate-50 px-4 py-3 text-xs text-slate-600">
          Submit expense reports in Gusto within 30 days with itemized receipts. Questions? Email{' '}
          <span className="font-medium text-slate-800">sarah@coolbreezehvac.com</span>
          <CopyButton text="sarah@coolbreezehvac.com" className="ml-2" />
        </p>
      </section>

      <div className="mb-6 grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-slate-900">Payroll Schedule</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-xs text-slate-500">
                  <th className="pb-3 pr-4 font-medium">Pay Period</th>
                  <th className="pb-3 pr-4 font-medium">Pay Date</th>
                  <th className="pb-3 font-medium">Type</th>
                </tr>
              </thead>
              <tbody className="text-slate-700">
                {payrollSchedule.map((row) => (
                  <tr key={row.period} className="border-b border-slate-50">
                    <td className="py-2.5 pr-4">{row.period}</td>
                    <td className="py-2.5 pr-4 font-medium text-blue-600">{row.payDate}</td>
                    <td className="py-2.5 text-slate-500">{row.type}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-slate-500">
            Direct deposit via Gusto. Timesheets must be submitted in ServiceTitan by 5:00 PM on the last day
            of each pay period.
          </p>
        </section>

        <section className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-slate-900">Accepted Payment Methods</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {paymentMethods.map((method) => (
              <div
                key={method.name}
                className="rounded-xl border border-[#e2e8f0] bg-slate-50/50 p-4 transition hover:shadow-sm"
              >
                <div className={`mb-3 inline-flex rounded-xl p-2.5 ${method.color}`}>
                  <method.icon className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">{method.name}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{method.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <AiCTA />
    </div>
  )
}
