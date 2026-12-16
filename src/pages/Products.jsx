import { useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, FileText, Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import { ALLOY_INGOTS } from '../data/alloys';
import AlloySpecModal from '../components/AlloySpecModal';

const STANDARDS = ['All', 'JIS', 'ASTM', 'BS'];
const METHODS = ['All', 'HPDC', 'LPDC', 'GDC', 'Sand'];

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialMethod = searchParams.get('method') || 'All';
  const initialGradeQuery = searchParams.get('grade') || '';

  const [standardFilter, setStandardFilter] = useState('All');
  const [methodFilter, setMethodFilter] = useState(
    METHODS.includes(initialMethod) ? initialMethod : 'All'
  );
  const [searchQuery, setSearchQuery] = useState(initialGradeQuery);
  const [selectedAlloy, setSelectedAlloy] = useState(null);
  const specDialogRef = useRef(null);

  const filteredAlloys = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALLOY_INGOTS.filter((alloy) => {
      const matchesStandard = standardFilter === 'All' || alloy.standard === standardFilter;
      const matchesMethod =
        methodFilter === 'All' || alloy.castingMethods.includes(methodFilter);
      const matchesSearch =
        !q ||
        alloy.grade.toLowerCase().includes(q) ||
        alloy.standardCode.toLowerCase().includes(q) ||
        alloy.category.toLowerCase().includes(q) ||
        alloy.applications.some((app) => app.toLowerCase().includes(q));
      return matchesStandard && matchesMethod && matchesSearch;
    });
  }, [standardFilter, methodFilter, searchQuery]);

  const clearFilters = () => {
    setStandardFilter('All');
    setMethodFilter('All');
    setSearchQuery('');
    setSearchParams({});
  };

  return (
    <>
      {/* Header */}
      <section className="bg-slate-950 py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-amber-400">
            Technical Catalogue
          </span>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            Aluminium Alloy Ingots
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-300">
            Filter by casting process or international standard. Click any alloy grade to inspect
            its full chemical composition limits and metallurgical profile.
          </p>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="border-b border-slate-200 bg-white py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <search className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Search Input */}
            <div className="relative w-full lg:max-w-sm">
              <label htmlFor="alloy-search" className="visually-hidden">
                Search alloy grades, standards, or applications
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="alloy-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search grade (ADC12, A356) or application..."
                className="w-full rounded-lg border border-slate-300 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-600 focus:bg-white"
              />
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="mr-1 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  Process:
                </span>
                {METHODS.map((m) => (
                  <button
                    key={m}
                    type="button"
                    aria-pressed={methodFilter === m}
                    onClick={() => setMethodFilter(m)}
                    className={`rounded-md px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                      methodFilter === m
                        ? 'bg-slate-950 text-amber-400'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="mr-1 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Standard:
                </span>
                {STANDARDS.map((std) => (
                  <button
                    key={std}
                    type="button"
                    aria-pressed={standardFilter === std}
                    onClick={() => setStandardFilter(std)}
                    className={`rounded-md px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                      standardFilter === std
                        ? 'bg-amber-600 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {std}
                  </button>
                ))}
              </div>
            </div>
          </search>
        </div>
      </section>

      {/* Product Cards Grid */}
      <section className="bg-slate-50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filteredAlloys.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
              <p className="font-display text-lg font-bold text-slate-900">
                No matching standard alloy grade found
              </p>
              <p className="mt-2 text-sm text-slate-600">
                We also manufacture custom aluminium alloy compositions to customer specifications.
              </p>
              <div className="mt-6 flex justify-center gap-3">
                <button
                  type="button"
                  onClick={clearFilters}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                >
                  Reset Filters
                </button>
                <Link
                  to="/contact?grade=Custom"
                  className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-700"
                >
                  Request Custom Alloy
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredAlloys.map((alloy) => {
                const topElements = alloy.composition.slice(0, 3);
                return (
                  <article
                    key={alloy.id}
                    className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:border-amber-400 hover:shadow-md"
                  >
                    <div>
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                        <img
                          src={alloy.image}
                          alt={`${alloy.grade} aluminium alloy ingots (${alloy.standardCode})`}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                          <span className="rounded bg-white/95 px-2.5 py-1 font-mono text-xs font-semibold text-slate-800 shadow-xs backdrop-blur-xs">
                            {alloy.standardCode}
                          </span>
                          <div className="flex gap-1">
                            {alloy.castingMethods.map((m) => (
                              <span
                                key={m}
                                className="rounded bg-slate-950/85 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-400 backdrop-blur-xs"
                              >
                                {m}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="p-6 pb-0">
                        <h2 className="font-display text-2xl font-extrabold text-slate-950">
                          {alloy.grade}
                        </h2>
                        <p className="text-xs font-semibold text-amber-700">{alloy.category}</p>
                        <p className="mt-3 text-sm leading-relaxed text-slate-600">{alloy.summary}</p>

                        {/* Mini Composition Snapshot */}
                        <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50 p-3">
                          <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                            Key Composition Snapshot
                          </span>
                          <div className="mt-2 grid grid-cols-3 gap-2">
                            {topElements.map((el) => (
                              <div key={el.element}>
                                <span className="block text-[11px] text-slate-500">
                                  {el.element.match(/\(([^)]+)\)/)?.[1] || el.element}
                                </span>
                                <span className="font-mono text-xs font-bold text-slate-900">
                                  {el.range}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="m-6 mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                      <button
                        type="button"
                        onClick={() => setSelectedAlloy(alloy)}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-colors"
                      >
                        <FileText className="h-4 w-4" aria-hidden="true" />
                        <span>View Spec Sheet</span>
                      </button>
                      <Link
                        to={`/contact?grade=${alloy.grade}`}
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-amber-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-amber-700 transition-colors"
                      >
                        <span>Quote</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Quick Comparison Matrix */}
      <section className="border-t border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <h2 id="comparison-caption" className="font-display text-2xl font-extrabold text-slate-950">
              Quick Alloy Grade Comparison Matrix
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Side-by-side reference of standard specifications, casting compatibility, and primary
              alloying elements.
            </p>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby="comparison-caption"
            className="table-wrapper rounded-2xl border border-slate-200 shadow-sm"
          >
            <table className="spec-table text-left text-sm">
              <caption className="visually-hidden">
                Comparison of aluminium alloy ingot grades manufactured by Kothari Metal Work Pvt Ltd
              </caption>
              <thead className="bg-slate-950 text-xs font-semibold uppercase tracking-wider text-slate-200">
                <tr>
                  <th scope="col" className="px-4 py-3.5">
                    Grade
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    Reference Standard
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    Casting Methods
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    Melting Range
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    Density
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-right">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {ALLOY_INGOTS.map((alloy) => (
                  <tr key={alloy.id} className="hover:bg-slate-50">
                    <th scope="row" className="px-4 py-3.5 font-display font-bold text-slate-950">
                      {alloy.grade}
                    </th>
                    <td data-label="Reference Standard" className="px-4 py-3.5 font-mono text-xs text-slate-700">
                      {alloy.standardCode}
                    </td>
                    <td data-label="Casting Methods" className="px-4 py-3.5 font-mono text-xs text-slate-700">
                      {alloy.castingMethods.join(', ')}
                    </td>
                    <td data-label="Melting Range" className="px-4 py-3.5 font-mono text-xs text-slate-700">
                      {alloy.meltingRange}
                    </td>
                    <td data-label="Density" className="px-4 py-3.5 font-mono text-xs text-slate-700">
                      {alloy.density}
                    </td>
                    <td data-label="Action" className="px-4 py-3.5 sm:text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedAlloy(alloy)}
                        className="font-semibold text-amber-700 hover:text-amber-800 underline underline-offset-2"
                      >
                        Full Chemistry
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Custom Alloy Banner */}
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <Sparkles className="mt-1 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
              <div>
                <h3 className="font-display text-lg font-bold text-slate-950">
                  Require a Custom Chemical Composition or Toll Reprocessing?
                </h3>
                <p className="mt-1 text-sm text-slate-700">
                  Send us your target element tolerances (Si, Cu, Mg, Fe, Sr-modified) for custom
                  master-alloy or ingot batches.
                </p>
              </div>
            </div>
            <Link
              to="/contact?grade=Custom"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-slate-950 px-5 py-3 text-sm font-bold text-white hover:bg-slate-900 transition-colors"
            >
              <span>Discuss Custom Spec</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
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
