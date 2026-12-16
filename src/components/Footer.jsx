import { Link } from 'react-router-dom';
import { Layers, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { COMPANY } from '../data/company';
import { ALLOY_INGOTS } from '../data/alloys';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-amber-400 ring-1 ring-slate-700">
                <Layers className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <span className="block font-display text-base font-extrabold tracking-tight text-white">
                  KOTHARI METAL WORK
                </span>
                <span className="block text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                  Pvt. Ltd.
                </span>
              </div>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Precision manufacturer & reprocessor of high-grade aluminium alloy ingots for
              automotive, EV, electrical, and engineering foundries across India and global markets.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-400">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>{COMPANY.certification}</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-amber-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-amber-400 transition-colors">
                  About Us & Infrastructure
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-amber-400 transition-colors">
                  Alloy Ingot Catalogue
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-amber-400 transition-colors">
                  Request for Quote (RFQ)
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Alloy Grades */}
          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Core Alloy Grades
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
              {ALLOY_INGOTS.map((alloy) => (
                <li key={alloy.id}>
                  <Link
                    to={`/products?grade=${alloy.grade}`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300 hover:text-amber-400 transition-colors"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500/70" aria-hidden="true" />
                    {alloy.grade}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-slate-400">
              Custom alloy formulations available as per buyer chemical spec.
            </p>
          </div>

          {/* Contact Details */}
          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Plant & Sales Desk
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <span className="text-slate-400 leading-snug">{COMPANY.plantAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <a
                  href={`tel:${COMPANY.phone.replace(/\s+/g, '')}`}
                  className="hover:text-amber-400 transition-colors"
                >
                  {COMPANY.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <a
                  href={`mailto:${COMPANY.salesEmail}`}
                  className="hover:text-amber-400 transition-colors"
                >
                  {COMPANY.salesEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
          <p className="font-mono">
            Compliant with ASTM • EN / DIN • BS 1490 • JIS Standards
          </p>
        </div>
      </div>
    </footer>
  );
}
