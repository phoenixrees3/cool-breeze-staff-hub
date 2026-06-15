import { Building2, Phone, User, Hash, Package } from 'lucide-react'
import { vendors } from '../data/vendors'

export default function VendorContacts() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-4xl tracking-wide text-slate-900">Vendor Contacts</h1>
        <p className="mt-1 text-slate-500">
          Approved suppliers and account numbers for parts, refrigerant, and equipment
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {vendors.map((vendor) => (
          <article
            key={vendor.id}
            className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm transition hover:shadow-md"
          >
            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <Building2 className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="font-semibold text-slate-900">{vendor.company}</h2>
                <div className="mt-3 space-y-2.5 text-sm">
                  <div className="flex items-center gap-2 text-slate-600">
                    <User className="h-4 w-4 shrink-0 text-slate-400" />
                    <span>{vendor.rep}</span>
                  </div>
                  <a
                    href={`tel:${vendor.phone.replace(/\D/g, '')}`}
                    className="flex items-center gap-2 text-slate-600 transition hover:text-blue-600"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-slate-400" />
                    {vendor.phone}
                  </a>
                  <div className="flex items-center gap-2 text-slate-600">
                    <Hash className="h-4 w-4 shrink-0 text-slate-400" />
                    <span className="font-mono text-xs">{vendor.accountNumber}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-4 border-t border-slate-100 pt-4">
              <div className="flex items-start gap-2">
                <Package className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                <p className="text-sm leading-relaxed text-slate-600">{vendor.supplies}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
