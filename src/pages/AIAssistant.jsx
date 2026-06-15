import { useState } from 'react'
import { ChevronDown, ExternalLink, MessageSquare, Bot } from 'lucide-react'
import CopyButton from '../components/CopyButton'
import { CHATGPT_URL, CLAUDE_URL } from '../constants'

const exampleQuestions = [
  'What is the delta-T target for a residential AC system in Fort Myers humidity?',
  'Walk me through the lockout/tagout procedure before servicing a condenser.',
  'What is our callback policy during summer surge season?',
  'How do I charge an R-410A system with a 25-foot line set?',
]

const faqItems = [
  {
    q: 'What refrigerants can I recover on a residential job?',
    a: 'Cool Breeze handles R-410A and R-22 on legacy systems. All techs must hold valid EPA 608 certification. Log every pound recovered on the refrigerant tracking sheet before returning cylinders to Gulf Coast Refrigerants.',
  },
  {
    q: 'What is our standard callback window?',
    a: 'During summer surge season (May–September), all callbacks must be completed within 48 hours. Communicate any delays to dispatch and document the reason in the field app.',
  },
  {
    q: 'How do I handle a customer complaint about pricing?',
    a: 'Follow the 5-step complaint process: Listen, Acknowledge, Investigate, Resolve, Follow Up. Never argue pricing on-site — offer to have Sarah or Dave call back within 2 hours if needed.',
  },
]

export default function AIAssistant() {
  const [openFaq, setOpenFaq] = useState(null)

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-4xl tracking-wide text-slate-900">AI Assistant</h1>
        <p className="mt-1 text-slate-500">
          Meet Breeze — your AI-powered knowledge base for all Cool Breeze procedures
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">What Breeze Knows</h2>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {[
                'All 24 Cool Breeze SOPs with step-by-step detail',
                'Safety protocols — LOTO, refrigerant handling, PPE requirements',
                'Service pricing guide and invoicing procedures',
                'Customer service scripts and complaint handling',
                'Equipment specs, refrigerant charge tables, and delta-T standards',
                'HR policies, certification requirements, and onboarding checklists',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">Tips for Better Answers</h2>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              <li>Be specific — mention equipment type, refrigerant, or job context</li>
              <li>Reference SOP names when you know them</li>
              <li>Ask follow-up questions to drill into steps</li>
              <li>Use Breeze in the field for quick reference, not as a substitute for certified training</li>
            </ul>
          </div>

          <div className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-bold text-slate-900">Example Questions</h2>
            <div className="space-y-3">
              {exampleQuestions.map((q) => (
                <div
                  key={q}
                  className="flex items-start justify-between gap-3 rounded-lg bg-slate-50 p-3"
                >
                  <p className="text-sm text-slate-700">{q}</p>
                  <CopyButton text={q} />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-1">
            <div className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm transition hover:shadow-md">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100">
                <MessageSquare className="h-6 w-6 text-emerald-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Breeze via ChatGPT</h3>
              <p className="mt-2 text-sm text-slate-600">
                Custom-trained GPT built on all Cool Breeze SOPs and procedures. Best for
                detailed step-by-step guidance in the field.
              </p>
              <a
                href={CHATGPT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                Open Breeze in ChatGPT
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <div className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm transition hover:shadow-md">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100">
                <Bot className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Breeze via Claude</h3>
              <p className="mt-2 text-sm text-slate-600">
                Access Breeze through Claude&apos;s AI interface. Great for policy questions,
                writing customer communications, and complex troubleshooting.
              </p>
              <a
                href={CLAUDE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-orange-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-700"
              >
                Open Breeze in Claude
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-[#e2e8f0] bg-white shadow-sm">
            <h2 className="border-b border-slate-100 p-4 text-lg font-bold text-slate-900">
              What can I ask Breeze?
            </h2>
            {faqItems.map((item, i) => (
              <div key={i} className="border-b border-slate-100 last:border-0">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex w-full items-center justify-between p-4 text-left text-sm font-medium text-slate-800 transition hover:bg-slate-50"
                >
                  {item.q}
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-400 transition ${openFaq === i ? 'rotate-180' : ''}`}
                  />
                </button>
                {openFaq === i && (
                  <p className="px-4 pb-4 text-sm leading-relaxed text-slate-600">{item.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
