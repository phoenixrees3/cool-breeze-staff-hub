import {
  Phone,
  Calendar,
  Handshake,
  Ear,
  Search,
  CheckCircle,
  MessageCircle,
  Star,
  FileText,
  Smile,
  Wrench,
  ThumbsUp,
} from 'lucide-react'
import AiCTA from '../components/AiCTA'
import CopyButton from '../components/CopyButton'
import { COMPANY } from '../constants'

const phoneScripts = [
  {
    label: 'Inbound Greeting',
    text: `Thank you for calling Cool Breeze HVAC, this is [Your Name]. How can I help you stay comfortable today?`,
  },
  {
    label: 'After-Hours Emergency',
    text: `You've reached Cool Breeze HVAC after hours. If this is a life-safety emergency involving gas or carbon monoxide, please hang up and dial 911. For urgent no-cool or no-heat service in Lee or Collier County, leave your name, address, and callback number — a technician will return your call within 30 minutes.`,
  },
  {
    label: 'Hold Script',
    text: `I'm going to place you on a brief hold while I check our schedule for Fort Myers. It should only take a moment — thank you for your patience.`,
  },
  {
    label: 'Transfer to Dispatch',
    text: `I'm going to connect you with our dispatch team who can get a technician routed to your address today. One moment please.`,
  },
]

const bookingSteps = [
  'Verify customer name, service address, and best callback number. Confirm gate code or community access if applicable.',
  'Identify the issue: no-cool, no-heat, maintenance, install estimate, or warranty callback. Ask equipment age and brand if known.',
  'Check ServiceTitan availability for the requested date. Offer the earliest window — morning (8–12) or afternoon (12–5).',
  'Quote the diagnostic fee ($89 residential / $129 commercial) and explain it applies toward repair if work is approved same visit.',
  'Confirm appointment details aloud: date, arrival window, tech name if assigned, and diagnostic fee amount.',
  'Send confirmation text from the ServiceTitan template. Add notes for pets, parking restrictions, or prior callback history.',
  'Flag emergency no-cool calls (elderly, infant, medical equipment) for priority dispatch — notify Sarah Chen immediately.',
]

const onSiteGuide = {
  firstImpressions: [
    'Smile, make eye contact, and introduce yourself with a firm handshake (if appropriate).',
    'Wear a clean Cool Breeze polo and put boot covers on before entering — every Fort Myers home, every time.',
    'Confirm the customer\'s name and the work scope before opening any equipment.',
    'Ask where you can set up tools and protect flooring — offer a drop cloth proactively.',
  ],
  duringJob: [
    'Keep the customer informed at key milestones: diagnosis complete, parts needed, estimated completion time.',
    'If the repair exceeds the original quote by more than $100, call the customer to the work area and explain before proceeding.',
    'Keep radio/music volume low and language professional — neighbors in gated communities notice.',
    'Never leave tools, refrigerant cylinders, or open panels unattended with children or pets on site.',
  ],
  completion: [
    'Walk the customer through what was done, show before/after readings (temperature split, pressures, amp draws).',
    'Demonstrate thermostat operation and explain any recommended follow-up (filter size, maintenance plan).',
    'Collect payment or process financing on the spot — do not leave without closing the job in ServiceTitan.',
    'Hand the customer the Cool Breeze door hanger with review QR code and ask: "Would you mind leaving us a quick Google review?"',
  ],
}

const complaintSteps = [
  { icon: Ear, title: 'Listen', description: 'Let the customer speak without interrupting. Take notes on their exact concern and timeline.' },
  { icon: ThumbsUp, title: 'Acknowledge', description: 'Validate their frustration: "I understand why that\'s frustrating, and I want to make this right."' },
  { icon: Search, title: 'Investigate', description: 'Review ServiceTitan history, tech notes, and photos. Call the field tech if needed before responding.' },
  { icon: CheckCircle, title: 'Resolve', description: 'Offer a concrete solution: callback, credit, re-service, or manager follow-up within 2 hours.' },
  { icon: MessageCircle, title: 'Follow Up', description: 'Sarah Chen calls within 24 hours to confirm satisfaction. Log resolution in the complaint tracker.' },
]

const reviewScript = `Hi [Customer Name], this is [Your Name] with Cool Breeze HVAC — we serviced your [AC/furnace] at [Address] on [Date]. I'm glad we could get your system running again before the heat hits Fort Myers. If you have a moment, we'd really appreciate a quick Google review — it helps other homeowners in Lee County find reliable HVAC service. Here's the link: [Google Review Link]. Thank you for choosing Cool Breeze!`

const upsellScript = `Based on what we found today, your [brand] system is [age] years old and the [component] is showing wear. Our Cool Breeze Service Agreement covers two tune-ups per year, priority scheduling during summer surge, and 15% off all repairs — for $19/month. Most of our Fort Myers customers on the plan avoid emergency breakdowns during the hottest weeks. Would you like me to email the agreement details, or we can sign you up right now in ServiceTitan?`

export default function CustomerService() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-4xl tracking-wide text-slate-900">Customer Service</h1>
        <p className="mt-1 text-slate-500">
          {COMPANY.name} — phone standards, booking flow, and customer interaction guides for {COMPANY.serviceArea}
        </p>
      </div>

      <div className="mb-6 rounded-xl border border-blue-200 bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white shadow-lg shadow-blue-600/20">
        <p className="font-display text-2xl tracking-wide">The Cool Breeze Standard</p>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-blue-100">
          Every customer interaction — phone, text, email, or in-person — reflects our reputation in Fort Myers.
          We are professional, transparent, and responsive. We never upsell under pressure, argue about pricing on-site,
          or leave a home without explaining what we did and why. When in doubt, escalate to Sarah Chen.
        </p>
      </div>

      <div className="space-y-6">
        <section className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-600">
              <Phone className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">Phone Standards</h2>
          </div>
          <div className="space-y-4">
            {phoneScripts.map((script) => (
              <blockquote
                key={script.label}
                className="rounded-xl border border-slate-100 bg-slate-50 p-4"
              >
                <div className="mb-2 flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{script.label}</p>
                  <CopyButton text={script.text} />
                </div>
                <p className="text-sm italic leading-relaxed text-slate-700">&ldquo;{script.text}&rdquo;</p>
              </blockquote>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-xl bg-violet-50 p-2.5 text-violet-600">
              <Calendar className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">Appointment Booking</h2>
          </div>
          <ol className="space-y-3">
            {bookingSteps.map((step, i) => (
              <li key={step} className="flex gap-3 text-sm text-slate-700">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-600 text-xs font-bold text-white">
                  {i + 1}
                </span>
                <span className="pt-1 leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
              <Handshake className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">On-Site Interaction Guide</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <Smile className="h-4 w-4 text-blue-500" />
                <h3 className="text-sm font-bold text-slate-900">First Impressions</h3>
              </div>
              <ul className="space-y-2">
                {onSiteGuide.firstImpressions.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="mb-3 flex items-center gap-2">
                <Wrench className="h-4 w-4 text-emerald-500" />
                <h3 className="text-sm font-bold text-slate-900">During the Job</h3>
              </div>
              <ul className="space-y-2">
                {onSiteGuide.duringJob.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="mb-3 flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-violet-500" />
                <h3 className="text-sm font-bold text-slate-900">Completion</h3>
              </div>
              <ul className="space-y-2">
                {onSiteGuide.completion.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-lg font-bold text-slate-900">Complaint Handling — 5-Step Process</h2>
          <div className="grid gap-4 sm:grid-cols-5">
            {complaintSteps.map((step, i) => {
              const Icon = step.icon
              return (
                <div key={step.title} className="relative text-center">
                  {i < complaintSteps.length - 1 && (
                    <div className="absolute left-[calc(50%+24px)] top-6 hidden h-0.5 w-[calc(100%-48px)] bg-slate-200 sm:block" />
                  )}
                  <div className="relative mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white shadow-md">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="mt-3 text-sm font-bold text-slate-900">
                    {i + 1}. {step.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">{step.description}</p>
                </div>
              )
            })}
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-xl bg-amber-50 p-2.5 text-amber-600">
                <Star className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">Review Generation Script</h2>
            </div>
            <blockquote className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <p className="text-sm leading-relaxed text-slate-700">{reviewScript}</p>
            </blockquote>
            <div className="mt-4">
              <CopyButton text={reviewScript} />
            </div>
          </section>

          <section className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-600">
                <FileText className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">Service Agreement Upsell Script</h2>
            </div>
            <blockquote className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <p className="text-sm leading-relaxed text-slate-700">{upsellScript}</p>
            </blockquote>
            <div className="mt-4">
              <CopyButton text={upsellScript} />
            </div>
          </section>
        </div>
      </div>

      <AiCTA />
    </div>
  )
}
