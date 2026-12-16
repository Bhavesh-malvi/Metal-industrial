import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { ALLOY_INGOTS } from '../data/alloys';
import { COMPANY } from '../data/company';

export default function Contact() {
  const [searchParams] = useSearchParams();
  const initialGrade = searchParams.get('grade') || '';

  const formRef = useRef(null);
  const [submittedRefId, setSubmittedRefId] = useState('');
  const [submittedGrade, setSubmittedGrade] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    alloyGrade: initialGrade,
    quantityMt: '',
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    if (initialGrade) {
      setFormData((prev) => ({ ...prev, alloyGrade: initialGrade }));
    }
  }, [initialGrade]);

  const validateField = (el) => {
    if (!el || !el.name) return '';
    if (el.validity.valueMissing) {
      return 'This field is required.';
    }
    if (el.validity.typeMismatch && el.type === 'email') {
      return 'Enter a valid business email (e.g., purchase@company.com).';
    }
    if (el.validity.patternMismatch) {
      return 'Enter a valid 10–15 digit phone number.';
    }
    return '';
  };

  const handleBlur = (e) => {
    const el = e.target;
    if (!el.value && !el.dataset.touched) return;
    const msg = validateField(el);
    setFieldErrors((prev) => ({ ...prev, [el.name]: msg }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    e.target.dataset.touched = 'true';
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error as soon as input becomes valid
    if (fieldErrors[name] && e.target.validity.valid) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    const controls = Array.from(form.querySelectorAll('input, select, textarea'));
    const nextErrors = {};
    let firstInvalidEl = null;

    for (const el of controls) {
      const msg = validateField(el);
      if (msg) {
        nextErrors[el.name] = msg;
        el.classList.add('user-invalid-fallback');
        if (!firstInvalidEl) firstInvalidEl = el;
      } else {
        el.classList.remove('user-invalid-fallback');
      }
    }

    setFieldErrors(nextErrors);

    if (firstInvalidEl) {
      firstInvalidEl.focus();
      return;
    }

    const refCode = `KMW-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRefId(refCode);
    setSubmittedGrade(formData.alloyGrade || 'Custom Alloy');
    setFormData({
      fullName: '',
      companyName: '',
      email: '',
      phone: '',
      alloyGrade: '',
      quantityMt: '',
      message: '',
    });
    setFieldErrors({});
  };

  return (
    <>
      {/* Header */}
      <section className="bg-slate-950 py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-amber-400">
            B2B Sales & Technical Desk
          </span>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            Request an Alloy Quote (RFQ)
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-300">
            Looking for spot lots, monthly contract pricing, or scrap toll-reprocessing? Share your
            requirements below and our metallurgical sales team will respond within 24 hours.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* RFQ Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <h2 id="rfq-form-heading" className="font-display text-2xl font-extrabold text-slate-950">
                  Inquiry & Specification Form
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Fields marked with <span className="text-red-600 font-bold">*</span> are required.
                </p>

                {/* Live status announcement on successful submit */}
                <div role="status" aria-live="polite">
                  {submittedRefId && (
                    <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950">
                      <div className="flex items-start gap-3">
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="font-display font-bold">
                            Quote Request Received ({submittedRefId})
                          </p>
                          <p className="mt-1 text-sm text-emerald-800">
                            Thank you! Our sales engineering desk has logged your inquiry for{' '}
                            <strong className="font-mono">{submittedGrade}</strong> and will reply
                            with pricing and MTC availability shortly.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <form
                  ref={formRef}
                  aria-labelledby="rfq-form-heading"
                  noValidate
                  onSubmit={handleSubmit}
                  className="mt-6 space-y-5"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fullName" className="block text-sm font-semibold text-slate-800">
                        Full Name <span aria-hidden="true" className="text-red-600">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        enterKeyHint="next"
                        value={formData.fullName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={fieldErrors.fullName ? 'true' : 'false'}
                        aria-describedby={fieldErrors.fullName ? 'fullName-error' : undefined}
                        placeholder="e.g., Rajesh Sharma"
                        className="rfq-input mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 placeholder:text-slate-400"
                      />
                      <div
                        id="fullName-error"
                        className={`rfq-error mt-1.5 items-center gap-1.5 text-xs font-medium text-red-600 ${
                          fieldErrors.fullName ? '!flex' : ''
                        }`}
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{fieldErrors.fullName || 'Please enter your full name.'}</span>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="companyName" className="block text-sm font-semibold text-slate-800">
                        Company / Foundry Name{' '}
                        <span aria-hidden="true" className="text-red-600">*</span>
                      </label>
                      <input
                        id="companyName"
                        name="companyName"
                        type="text"
                        required
                        autoComplete="organization"
                        enterKeyHint="next"
                        value={formData.companyName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={fieldErrors.companyName ? 'true' : 'false'}
                        aria-describedby={fieldErrors.companyName ? 'companyName-error' : undefined}
                        placeholder="e.g., Apex Die Castings Pvt Ltd"
                        className="rfq-input mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 placeholder:text-slate-400"
                      />
                      <div
                        id="companyName-error"
                        className={`rfq-error mt-1.5 items-center gap-1.5 text-xs font-medium text-red-600 ${
                          fieldErrors.companyName ? '!flex' : ''
                        }`}
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{fieldErrors.companyName || 'Please enter your company name.'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-slate-800">
                        Business Email <span aria-hidden="true" className="text-red-600">*</span>
                      </label>
                      <span id="email-hint" className="mt-0.5 block text-xs text-slate-500">
                        Format: purchase@company.com
                      </span>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        enterKeyHint="next"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={fieldErrors.email ? 'true' : 'false'}
                        aria-describedby={
                          fieldErrors.email ? 'email-hint email-error' : 'email-hint'
                        }
                        placeholder="you@company.com"
                        className="rfq-input mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 placeholder:text-slate-400"
                      />
                      <div
                        id="email-error"
                        className={`rfq-error mt-1.5 items-center gap-1.5 text-xs font-medium text-red-600 ${
                          fieldErrors.email ? '!flex' : ''
                        }`}
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>
                          {fieldErrors.email || 'Enter an email address in the format you@company.com.'}
                        </span>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-slate-800">
                        Phone / WhatsApp <span aria-hidden="true" className="text-red-600">*</span>
                      </label>
                      <span id="phone-hint" className="mt-0.5 block text-xs text-slate-500">
                        Include country or STD code if outside India
                      </span>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        inputMode="tel"
                        autoComplete="tel"
                        pattern="[+\d\s()-]{8,20}"
                        enterKeyHint="next"
                        value={formData.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={fieldErrors.phone ? 'true' : 'false'}
                        aria-describedby={
                          fieldErrors.phone ? 'phone-hint phone-error' : 'phone-hint'
                        }
                        placeholder="+91 98XXX XXXXX"
                        className="rfq-input mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 placeholder:text-slate-400"
                      />
                      <div
                        id="phone-error"
                        className={`rfq-error mt-1.5 items-center gap-1.5 text-xs font-medium text-red-600 ${
                          fieldErrors.phone ? '!flex' : ''
                        }`}
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{fieldErrors.phone || 'Enter a valid contact phone number.'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="alloyGrade" className="block text-sm font-semibold text-slate-800">
                        Required Alloy Grade <span aria-hidden="true" className="text-red-600">*</span>
                      </label>
                      <select
                        id="alloyGrade"
                        name="alloyGrade"
                        required
                        value={formData.alloyGrade}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={fieldErrors.alloyGrade ? 'true' : 'false'}
                        aria-describedby={fieldErrors.alloyGrade ? 'alloyGrade-error' : undefined}
                        className="rfq-input mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900"
                      >
                        <option value="">Select alloy grade...</option>
                        {ALLOY_INGOTS.map((alloy) => (
                          <option key={alloy.id} value={alloy.grade}>
                            {alloy.grade} ({alloy.standardCode})
                          </option>
                        ))}
                        <option value="Custom">Custom Alloy Specification</option>
                        <option value="Scrap Reprocessing">Aluminium Scrap Toll-Reprocessing</option>
                      </select>
                      <div
                        id="alloyGrade-error"
                        className={`rfq-error mt-1.5 items-center gap-1.5 text-xs font-medium text-red-600 ${
                          fieldErrors.alloyGrade ? '!flex' : ''
                        }`}
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{fieldErrors.alloyGrade || 'Please select an alloy grade.'}</span>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="quantityMt" className="block text-sm font-semibold text-slate-800">
                        Estimated Requirement (Metric Tons)
                      </label>
                      <input
                        id="quantityMt"
                        name="quantityMt"
                        type="text"
                        inputMode="decimal"
                        enterKeyHint="next"
                        value={formData.quantityMt}
                        onChange={handleChange}
                        placeholder="e.g., 25 MT / Month"
                        className="rfq-input mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-slate-800">
                      Technical Notes / Delivery Location{' '}
                      <span aria-hidden="true" className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={fieldErrors.message ? 'true' : 'false'}
                      aria-describedby={fieldErrors.message ? 'message-error' : undefined}
                      placeholder="Specify casting process (HPDC/LPDC/GDC), custom chemical tolerances, or delivery city..."
                      className="rfq-input mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 placeholder:text-slate-400"
                    />
                    <div
                      id="message-error"
                      className={`rfq-error mt-1.5 items-center gap-1.5 text-xs font-medium text-red-600 ${
                        fieldErrors.message ? '!flex' : ''
                      }`}
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        {fieldErrors.message || 'Please add brief requirements or delivery location.'}
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-amber-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-amber-700 transition-colors sm:w-auto"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Submit Quote Request</span>
                  </button>
                </form>
              </div>
            </div>

            {/* Direct Info Sidebar */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-slate-950 p-6 text-white sm:p-8">
                <h2 className="font-display text-xl font-extrabold">Direct Plant & Sales Desk</h2>
                <p className="mt-1.5 text-sm text-slate-400">
                  Connect directly with our metallurgical & dispatch team for urgent melt schedules.
                </p>

                <ul className="mt-6 space-y-5 text-sm">
                  <li className="flex items-start gap-3.5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
                    <div>
                      <span className="block font-semibold text-white">Manufacturing Plant</span>
                      <span className="mt-0.5 block text-slate-300 leading-relaxed">
                        {COMPANY.plantAddress}
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
                    <div>
                      <span className="block font-semibold text-white">Sales & Dispatch Desk</span>
                      <a
                        href={`tel:${COMPANY.phone.replace(/\s+/g, '')}`}
                        className="mt-0.5 block font-mono text-amber-300 hover:text-amber-200"
                      >
                        {COMPANY.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
                    <div>
                      <span className="block font-semibold text-white">Email Enquiries</span>
                      <a
                        href={`mailto:${COMPANY.salesEmail}`}
                        className="mt-0.5 block text-slate-300 hover:text-amber-300"
                      >
                        {COMPANY.salesEmail}
                      </a>
                      <a
                        href={`mailto:${COMPANY.infoEmail}`}
                        className="mt-0.5 block text-slate-400 hover:text-amber-300"
                      >
                        {COMPANY.infoEmail}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
                    <div>
                      <span className="block font-semibold text-white">Operating Hours</span>
                      <span className="mt-0.5 block text-slate-300">{COMPANY.hours}</span>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Embedded Map Card */}
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-200 px-5 py-3.5 flex items-center justify-between">
                  <span className="font-display text-sm font-bold text-slate-900">
                    Plant Location — Chakan MIDC, Pune
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-amber-700">
                    Industrial Hub
                  </span>
                </div>
                <iframe
                  title="Kothari Metal Work Pvt Ltd Plant Location Map"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=73.8100%2C18.7350%2C73.8900%2C18.7850&layer=mapnik"
                  className="h-56 w-full border-0"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
