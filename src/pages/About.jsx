import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Factory,
  FlaskConical,
  Recycle,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { COMPANY } from '../data/company';

const QA_STEPS = [
  {
    step: '01',
    title: 'Raw Material & Scrap Grading',
    desc: 'Incoming primary aluminium, clean extrusion scrap, and industrial returns are segregated by alloy family and checked for moisture and foreign inclusions.',
  },
  {
    step: '02',
    title: 'Controlled Melting & Degassing',
    desc: 'Charging in temperature-monitored furnaces followed by flux refining and rotary argon/nitrogen degassing to eliminate hydrogen porosity and oxides.',
  },
  {
    step: '03',
    title: 'OES Spectrometer Verification',
    desc: 'Every heat is sampled prior to tapping and verified on our 26-channel Optical Emission Spectrometer against ASTM, EN, DIN, BS, or JIS limits.',
  },
  {
    step: '04',
    title: 'Ingot Pouring & MTC Dispatch',
    desc: 'Cast on continuous ingot conveyors, stamped with heat-batch IDs, strapped into palletized bundles, and shipped with a signed Mill Test Certificate.',
  },
];

export default function About() {
  return (
    <>
      {/* Page Hero Banner */}
      <section className="bg-slate-950 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-amber-400">
            About {COMPANY.name}
          </span>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            Metallurgical Precision & Reliable Alloy Supply Since {COMPANY.established}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Built by seasoned foundry engineers and aluminium specialists, {COMPANY.name} delivers
            consistent-chemistry ingots and custom alloy reprocessing for high-volume OEMs.
          </p>
        </div>
      </section>

      {/* Company Overview & Pillars */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-amber-700">
                Who We Are
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-950">
                Dedicated Secondary Aluminium Refining & Custom Alloying
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {COMPANY.name} operates a modern aluminium alloy ingot manufacturing facility equipped
                with high-efficiency melting furnaces, automated casting conveyors, and an in-house
                metallurgical testing lab.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Beyond standard die-casting grades like <span className="font-mono font-semibold text-slate-900">ADC12</span>,{' '}
                <span className="font-mono font-semibold text-slate-900">A356</span>,{' '}
                <span className="font-mono font-semibold text-slate-900">LM6</span>, and{' '}
                <span className="font-mono font-semibold text-slate-900">LM25</span>, we partner with
                industrial foundries for closed-loop scrap reprocessing and custom elemental compositions.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <Award className="h-5 w-5 text-amber-600" aria-hidden="true" />
                  <div className="mt-2 font-display text-xl font-extrabold text-slate-950">
                    ISO 9001:2015
                  </div>
                  <p className="text-xs text-slate-600">Documented QMS & batch traceability</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <Truck className="h-5 w-5 text-amber-600" aria-hidden="true" />
                  <div className="mt-2 font-display text-xl font-extrabold text-slate-950">
                    {COMPANY.capacity}
                  </div>
                  <p className="text-xs text-slate-600">Just-in-time palletized delivery</p>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-lg">
              <img
                src="/images/molten-casting.jpg"
                alt="Tilting furnace pouring molten aluminium into precision ingot moulds"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="bg-slate-950 p-5 text-white">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
                  <Factory className="h-4 w-4" aria-hidden="true" />
                  <span>Foundry Infrastructure</span>
                </div>
                <p className="mt-1.5 text-sm text-slate-300">
                  Continuous casting lines producing clean, dross-free 7–8 kg ingots with uniform
                  stacking geometry for safe automated furnace charging.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Control Process */}
      <section className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-amber-700">
                Quality Assurance
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-950">
                Four-Stage Metallurgical Control
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Foundries rely on consistent alloy chemistry to prevent casting rejections, shrinkage
                defects, and tool wear. Every batch undergoes strict four-stage verification.
              </p>

              <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <img
                  src="/images/quality-lab.jpg"
                  alt="Optical Emission Spectrometer spark test stand analyzing an aluminium alloy sample"
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
                <div className="p-4 flex items-center gap-3">
                  <FlaskConical className="h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
                  <p className="text-xs font-medium text-slate-600">
                    Optical Emission Spectrometer (OES) calibration checked before every production shift.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
              {QA_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <span className="font-mono text-2xl font-extrabold text-amber-600">
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability & Circular Economy */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-slate-950 p-8 text-white sm:p-12">
            <div className="grid gap-8 lg:grid-cols-3 lg:items-center">
              <div className="lg:col-span-2">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-400 ring-1 ring-emerald-500/30">
                  <Recycle className="h-4 w-4" aria-hidden="true" />
                  <span>Circular Aluminium & Sustainability</span>
                </div>
                <h2 className="mt-4 font-display text-2xl font-extrabold sm:text-3xl">
                  Up to 95% Energy Savings Through Precision Secondary Refining
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  Secondary aluminium ingot production requires only a fraction of the energy needed
                  for primary smelting. We partner with OEM machining shops and stamping units to
                  convert clean industrial scrap back into certified casting ingots—lowering both
                  carbon footprint and raw material costs.
                </p>
                <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-300">
                  <li className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    Closed-loop toll conversion
                  </li>
                  <li className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    Baghouse emission filtration
                  </li>
                  <li className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    Dross recovery & minimal waste
                  </li>
                </ul>
              </div>

              <div className="flex flex-col gap-3 lg:items-end">
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-600 px-6 py-3.5 text-sm font-bold text-white hover:bg-amber-500 transition-colors"
                >
                  <span>Browse Alloy Specifications</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-200 hover:bg-slate-900 transition-colors"
                >
                  <span>Schedule Plant Visit</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
