import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Cpu,
  Factory,
  FlaskConical,
  Gauge,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { ALLOY_INGOTS, CASTING_METHODS } from '../data/alloys';
import { COMPANY } from '../data/company';
import AlloySpecModal from '../components/AlloySpecModal';

const INDUSTRIES = [
  {
    name: 'Automotive & EV Powertrain',
    detail: 'Cylinder heads, battery trays, gearboxes, crankcases & alloy wheels.',
    icon: Gauge,
  },
  {
    name: 'Electrical & Switchgear',
    detail: 'High-conductivity enclosures, LED heatsinks & motor end-bells.',
    icon: Cpu,
  },
  {
    name: 'Heavy Engineering & Hydraulics',
    detail: 'Pressure-tight pump housings, valves, compressors & manifolds.',
    icon: Factory,
  },
  {
    name: 'Marine & Infrastructure',
    detail: 'Corrosion-resistant LM6 coastal fittings & street-lighting castings.',
    icon: ShieldCheck,
  },
];

export default function Home() {
  const [selectedAlloy, setSelectedAlloy] = useState(null);
  const specDialogRef = useRef(null);

  const featuredAlloys = ALLOY_INGOTS.slice(0, 4);

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 text-white">
        <img
          src="/images/hero-ingots.jpg"
          alt="Precision-cast aluminium alloy ingots stacked inside Kothari Metal Work Pvt Ltd warehouse"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-85"
          fetchPriority="high"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/45 to-slate-950/15"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/50 bg-slate-950/55 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300 backdrop-blur-xs">
              <Award className="h-4 w-4 text-amber-400" aria-hidden="true" />
              <span>{COMPANY.certification} • Aluminium Alloy Manufacturer</span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-6xl leading-[1.08]">
              Precision Aluminium Alloy Ingots for{' '}
              <span className="text-amber-400">High-Integrity</span> Castings
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-100 drop-shadow-xs sm:text-lg">
              {COMPANY.name} manufactures and reprocesses spectrometer-certified aluminium alloy
              ingots engineered to strict <strong className="text-white">ASTM, EN, DIN, BS & JIS</strong>{' '}
              tolerances for die-casting and foundry leaders.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-lg bg-amber-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-amber-950/30 hover:bg-amber-500 transition-colors"
              >
                <span>Explore Alloy Grades</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-slate-950/60 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs hover:border-amber-400 hover:bg-slate-950/80 transition-colors"
              >
                <span>Request Bulk Quote (RFQ)</span>
              </Link>
            </div>

            {/* Key Metrics Row */}
            <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-white/20 pt-8 sm:grid-cols-3">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Annual Capacity
                </dt>
                <dd className="mt-1 font-display text-2xl font-extrabold text-white">
                  {COMPANY.capacity}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Industry Pedigree
                </dt>
                <dd className="mt-1 font-display text-2xl font-extrabold text-white">
                  {COMPANY.teamExperience.split(' ')[0]} Years
                </dd>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Quality Assurance
                </dt>
                <dd className="mt-1 font-display text-2xl font-extrabold text-amber-400">
                  100% OES Tested
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Standards Strip */}
      <section aria-label="International Quality Standards" className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-6 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
            Certified Compliance Across Global Standards
          </span>
          <div className="flex flex-wrap items-center gap-3">
            {['ASTM B179 / B85', 'EN AC / DIN 1725', 'BS 1490 (LM Series)', 'JIS H 5302', 'Custom Specs'].map(
              (std) => (
                <span
                  key={std}
                  className="rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-semibold text-slate-700"
                >
                  {std}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* Casting Methodologies Section */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-amber-700">
              Process Compatibility
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Tailored Alloys for Every Casting Process
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Clean melt chemistry, controlled gas porosity, and precise grain refinement tailored
              to your die-casting equipment.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {CASTING_METHODS.map((method) => (
              <article
                key={method.code}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="inline-flex items-center rounded-lg bg-slate-950 px-3 py-1.5 font-mono text-xs font-bold text-amber-400">
                    {method.code}
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-slate-950">
                    {method.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{method.desc}</p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Recommended Grades
                  </span>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {method.recommended.map((grade) => (
                        <span
                          key={grade}
                          className="rounded bg-amber-50 px-2.5 py-0.5 font-mono text-xs font-semibold text-amber-800 ring-1 ring-amber-200"
                        >
                          {grade}
                        </span>
                      ))}
                    </div>
                    <Link
                      to={`/products?method=${method.code}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-slate-900 hover:text-amber-700"
                    >
                      <span>Filter</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Alloy Ingots Preview */}
      <section className="border-y border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-amber-700">
                Product Portfolio
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                Core Aluminium Alloy Ingots
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm font-bold text-amber-700 hover:text-amber-800"
            >
              <span>View All {ALLOY_INGOTS.length} Alloy Grades & Spec Tables</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredAlloys.map((alloy) => (
              <article
                key={alloy.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 transition-all hover:border-amber-400 hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                    <img
                      src={alloy.image}
                      alt={`${alloy.grade} aluminium alloy ingots`}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute right-3 top-3 rounded bg-slate-950/85 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-400 backdrop-blur-xs">
                      {alloy.castingMethods.join(' / ')}
                    </span>
                  </div>

                  <div className="p-5 pb-0">
                    <span className="font-mono text-xs font-semibold text-slate-500">
                      {alloy.standardCode}
                    </span>
                    <h3 className="mt-1.5 font-display text-2xl font-extrabold text-slate-950">
                      {alloy.grade}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-amber-700">{alloy.category}</p>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 line-clamp-3">
                      {alloy.summary}
                    </p>
                  </div>
                </div>

                <div className="m-5 mt-5 flex items-center gap-2 border-t border-slate-200 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedAlloy(alloy)}
                    className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-800 hover:border-slate-900 hover:bg-slate-900 hover:text-white transition-colors"
                  >
                    Spec Sheet
                  </button>
                  <Link
                    to={`/contact?grade=${alloy.grade}`}
                    className="rounded-lg bg-amber-600 px-3 py-2 text-xs font-bold text-white hover:bg-amber-700 transition-colors"
                  >
                    Quote
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Infrastructure & Quality Lab Showcase */}
      <section className="py-16 sm:py-20 bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-amber-400">
                Foundry & QA Discipline
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                Every Melt Verified Before Pouring. Zero Compromise on Chemistry.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                From rotary furnace melting and inert-gas degassing to final spark testing on our
                Optical Emission Spectrometer (OES), {COMPANY.name} ensures tight elemental
                consistency across every ingot bundle.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-slate-200">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
                  <span>Batch-wise Mill Test Certificate (MTC) supplied with every dispatch</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <FlaskConical className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
                  <span>26-element OES spectrometer analysis & hydrogen porosity check</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
                  <span>Custom alloy formulation & industrial scrap toll-reprocessing</span>
                </li>
              </ul>

              <div className="mt-8">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-lg border border-amber-500/50 bg-amber-500/10 px-5 py-3 text-sm font-bold text-amber-300 hover:bg-amber-500/20 transition-colors"
                >
                  <span>Explore Our Plant & Quality Lab</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
                <img
                  src="/images/molten-casting.jpg"
                  alt="Molten aluminium pouring into automated ingot casting conveyor line"
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
                <div className="p-4">
                  <h3 className="font-display text-sm font-bold text-white">
                    Automated Ingot Casting Line
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Uniform 7–8 kg ingots with minimal dross and oxide inclusions.
                  </p>
                </div>
              </div>
              <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
                <img
                  src="/images/quality-lab.jpg"
                  alt="Optical Emission Spectrometer laboratory testing machined aluminium sample"
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
                <div className="p-4">
                  <h3 className="font-display text-sm font-bold text-white">
                    In-House OES Metallurgy Lab
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Real-time melt verification prior to ingot solidification.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-amber-700">
              Sectors We Power
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-950 sm:text-4xl">
              Built for Demanding Industrial Applications
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map(({ name, detail, icon: Icon }) => (
              <div
                key={name}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition-colors hover:border-slate-300 hover:bg-white"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-amber-400">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-950">{name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom RFQ CTA */}
      <section className="bg-amber-600 py-14 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-100">
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span>Ready for Scheduled Monthly Dispatch</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
              Need Custom Alloy Ingots or Bulk Foundry Supply?
            </h2>
            <p className="mt-1.5 text-sm text-amber-100 sm:text-base">
              Share your target chemical spec or grade requirement and get a quote within 24 business hours.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-slate-950 px-6 py-3.5 text-sm font-bold text-white shadow-lg hover:bg-slate-900 transition-colors"
          >
            <span>Request Quote Now</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <AlloySpecModal
        alloy={selectedAlloy}
        dialogRef={specDialogRef}
        onClose={() => setSelectedAlloy(null)}
      />
    </>
  );
}
