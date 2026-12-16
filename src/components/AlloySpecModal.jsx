import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, ArrowRight, Flame, Scale, CheckCircle2 } from 'lucide-react';

export default function AlloySpecModal({ alloy, dialogRef, onClose }) {
  // Open/close native modal dialog when `alloy` prop changes
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (alloy && !dialog.open) {
      dialog.showModal();
    } else if (!alloy && dialog.open) {
      dialog.close();
    }
  }, [alloy, dialogRef]);

  // Fallback light-dismiss for browsers without native `closedby="any"`
  const handleDialogClick = (e) => {
    const dialog = dialogRef.current;
    if (!dialog || e.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const isContent =
      rect.top <= e.clientY &&
      e.clientY <= rect.top + rect.height &&
      rect.left <= e.clientX &&
      e.clientX <= rect.left + rect.width;
    if (!isContent){
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="alloy-modal-title"
      onClose={onClose}
      onClick={handleDialogClick}
      className="w-full rounded-2xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl"
    >
      {alloy && (
        <div className="flex max-h-[calc(100dvh-2.5rem)] flex-col">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-slate-950 px-6 py-5 text-white">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-amber-500/20 px-2.5 py-0.5 font-mono text-xs font-semibold text-amber-400 ring-1 ring-amber-500/30">
                  {alloy.standardCode}
                </span>
                {alloy.castingMethods.map((method) => (
                  <span
                    key={method}
                    className="rounded bg-slate-800 px-2 py-0.5 font-mono text-xs text-slate-300"
                  >
                    {method}
                  </span>
                ))}
              </div>
              <h1 id="alloy-modal-title" className="mt-2 font-display text-2xl font-extrabold">
                {alloy.grade} Aluminium Alloy Ingot
              </h1>
              <p className="mt-1 text-sm text-slate-300">{alloy.category}</p>
            </div>

            <button
              type="button"
              autoFocus
              onClick={onClose}
              aria-label="Close technical specification sheet"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="overflow-y-auto px-6 py-6 space-y-6">
            <div className="grid gap-5 sm:grid-cols-5 sm:items-center">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-900 sm:col-span-2">
                <img
                  src={alloy.image}
                  alt={`${alloy.grade} aluminium alloy ingots`}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <p className="text-sm leading-relaxed text-slate-600 sm:col-span-3">{alloy.summary}</p>
            </div>

            {/* Quick Physical Metrics */}
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <Scale className="h-4 w-4 text-amber-600" aria-hidden="true" />
                  <span>Ingot Supply Form</span>
                </div>
                <p className="mt-1.5 text-sm font-semibold text-slate-900">{alloy.ingotWeight}</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <Flame className="h-4 w-4 text-amber-600" aria-hidden="true" />
                  <span>Melting Range</span>
                </div>
                <p className="mt-1.5 font-mono text-sm font-semibold text-slate-900">
                  {alloy.meltingRange}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Theoretical Density
                </div>
                <p className="mt-1.5 font-mono text-sm font-semibold text-slate-900">
                  {alloy.density}
                </p>
              </div>
            </div>

            {/* Responsive Chemical Composition Table */}
            <div>
              <h2 id="chem-table-caption" className="font-display text-base font-bold text-slate-950 mb-3">
                Standard Chemical Composition (% by Weight)
              </h2>
              <div
                tabIndex={0}
                role="region"
                aria-labelledby="chem-table-caption"
                className="table-wrapper rounded-xl border border-slate-200"
              >
                <table className="spec-table text-left text-sm">
                  <caption className="visually-hidden">
                    Chemical composition limits for {alloy.grade} aluminium alloy ingot
                  </caption>
                  <thead className="bg-slate-100 text-xs font-semibold uppercase tracking-wider text-slate-700">
                    <tr>
                      <th scope="col" className="px-4 py-3 border-b border-slate-200">
                        Element
                      </th>
                      <th scope="col" className="px-4 py-3 border-b border-slate-200">
                        Standard Limit (%)
                      </th>
                      <th scope="col" className="px-4 py-3 border-b border-slate-200">
                        Metallurgical Role
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {alloy.composition.map((row) => (
                      <tr key={row.element} className="hover:bg-slate-50/70">
                        <th scope="row" className="px-4 py-2.5 font-semibold text-slate-900">
                          {row.element}
                        </th>
                        <td
                          data-label="Standard Limit (%)"
                          className="px-4 py-2.5 font-mono text-xs font-semibold text-amber-700"
                        >
                          {row.range}
                        </td>
                        <td data-label="Metallurgical Role" className="px-4 py-2.5 text-slate-600">
                          {row.role}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Properties & Applications */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <h2 className="font-display text-sm font-bold uppercase tracking-wider text-slate-950">
                  Key Alloy Characteristics
                </h2>
                <ul className="mt-3 space-y-2">
                  {alloy.properties.map((prop) => (
                    <li key={prop} className="flex items-start gap-2 text-sm text-slate-600">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                        aria-hidden="true"
                      />
                      <span>{prop}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-display text-sm font-bold uppercase tracking-wider text-slate-950">
                  Typical Industrial Applications
                </h2>
                <ul className="mt-3 space-y-2">
                  {alloy.applications.map((app) => (
                    <li key={app} className="flex items-start gap-2 text-sm text-slate-600">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400"
                        aria-hidden="true"
                      />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4">
            <span className="text-xs text-slate-500">
              Supplied with batch-wise OES Spectrometer Test Certificate.
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                Close
              </button>
              <Link
                to={`/contact?grade=${alloy.grade}`}
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-700"
              >
                <span>Inquire for {alloy.grade}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
