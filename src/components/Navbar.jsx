import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ArrowRight, Layers } from 'lucide-react';
import { COMPANY } from '../data/company';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/products', label: 'Products' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const drawerRef = useRef(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

  // Close mobile drawer when route changes
  useEffect(() => {
    const dialog = drawerRef.current;
    if (dialog?.open) {
      dialog.close();
      setDrawerOpen(false);
    }
  }, [location.pathname]);

  const openDrawer = () => {
    const dialog = drawerRef.current;
    if (!dialog) return;
    dialog.showModal();
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    const dialog = drawerRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setDrawerOpen(false);
  };

  const handleBackdropClick = (e) => {
    const dialog = drawerRef.current;
    if (!dialog || e.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const inside =
      rect.top <= e.clientY &&
      e.clientY <= rect.top + rect.height &&
      rect.left <= e.clientX &&
      e.clientX <= rect.left + rect.width;
    if (!inside) closeDrawer();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      {/* Top Industrial Info Strip */}
      <div className="bg-slate-950 text-slate-300 text-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-medium text-amber-400">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" aria-hidden="true" />
              {COMPANY.certification}
            </span>
            <span className="hidden sm:inline text-slate-500">|</span>
            <span className="hidden sm:inline font-mono text-[11px] tracking-wide text-slate-300">
              Standards: {COMPANY.standards.join(' • ')}
            </span>
          </div>
          <a
            href={`tel:${COMPANY.phone.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-1.5 font-medium text-slate-200 hover:text-amber-400 transition-colors"
          >
            <Phone className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
            <span>{COMPANY.phone}</span>
          </a>
        </div>
      </div>

      {/* Primary Navigation Bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-amber-400 shadow-sm ring-1 ring-slate-800 transition-transform group-hover:scale-105">
            <Layers className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="leading-tight">
            <span className="block font-display text-base font-extrabold tracking-tight text-slate-950 sm:text-lg">
              Shree Shawariya Enterprise
            </span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              Pvt. Ltd. • Aluminium Alloys
            </span>
          </div>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-2">
          <ul className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    [
                      'relative inline-flex items-center px-3.5 py-2 text-sm font-semibold rounded-md transition-colors',
                      isActive
                        ? 'text-slate-950 bg-slate-100 after:absolute after:inset-x-3.5 after:bottom-1 after:h-0.5 after:rounded-full after:bg-amber-600'
                        : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50',
                    ].join(' ')
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-amber-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-amber-700 transition-colors ml-2"
          >
            <span>Request Quote</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={openDrawer}
            aria-controls="mobile-nav-drawer"
            aria-expanded={drawerOpen}
            aria-label="Open navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 md:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </nav>
      </div>

      {/* Mobile Navigation Native Dialog */}
      <dialog
        ref={drawerRef}
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        closedby="any"
        onClose={() => setDrawerOpen(false)}
        onClick={handleBackdropClick}
        className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-0 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <span className="font-display text-base font-bold text-slate-950">
            Kothari Metal Work Pvt Ltd
          </span>
          <button
            type="button"
            autoFocus
            onClick={closeDrawer}
            aria-label="Close navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile Primary" className="p-4">
          <ul className="space-y-1">
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    [
                      'flex items-center justify-between rounded-lg px-4 py-3 text-base font-semibold transition-colors',
                      isActive
                        ? 'bg-slate-900 text-white border-l-4 border-amber-500'
                        : 'text-slate-700 hover:bg-slate-100',
                    ].join(' ')
                  }
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-4 w-4 opacity-60" aria-hidden="true" />
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mt-5 border-t border-slate-200 pt-4">
            <Link
              to="/contact"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-amber-600 px-4 py-3 text-sm font-semibold text-white hover:bg-amber-700"
            >
              <span>Request Alloy Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </nav>
      </dialog>
    </header>
  );
}
