import {FormEvent, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Copy,
  Check,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import {COMPANY_INFO, SERVICES} from '../data/agencyData';
import {ModelTownMap} from './ModelTownMap';

interface ContactPageProps {
  initialService?: string;
  onBackToLanding: () => void;
  quotaExceeded: boolean;
}

interface FormValues {
  name: string;
  email: string;
  phone: string;
  service: string;
  timeline: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  'Full Digital Package (Web + SEO + Design + Social)',
];

const TIMELINE_OPTIONS = [
  'Immediate (2–4 Weeks)',
  'Standard (1–2 Months)',
  'Ongoing Monthly Retainer',
];

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const VIEWPORT = {once: true, amount: 0.12};

export function ContactPage({
  initialService,
  onBackToLanding,
  quotaExceeded,
}: ContactPageProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    phone: '',
    service:
      initialService && SERVICE_OPTIONS.includes(initialService)
        ? initialService
        : SERVICE_OPTIONS[0],
    timeline: TIMELINE_OPTIONS[0],
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<FormValues | null>(null);
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid work or personal email address.';
    }
    if (values.phone.trim() && values.phone.trim().length < 7) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please share at least a brief 1–2 sentence project summary.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedRecord({...values});
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setValues((prev) => ({
      ...prev,
      name: '',
      email: '',
      phone: '',
      message: '',
    }));
  };

  const handleCopy = async (field: 'phone' | 'email', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API restricted; link href still works directly
    }
  };

  return (
    <main className="bg-slate-50 text-slate-900 min-h-[calc(100vh-4.5rem)]">
      {/* Full-Page Contact Header Band */}
      <section className="bg-white border-b border-slate-200 pt-8 pb-10 sm:pt-12 sm:pb-14 lg:pt-14 lg:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-6">
          <motion.button
            type="button"
            initial={{opacity: 0, x: -8}}
            animate={{opacity: 1, x: 0}}
            transition={{duration: 0.35, ease: EASE}}
            onClick={onBackToLanding}
            className="inline-flex items-center gap-2 min-h-[40px] text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </motion.button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
            <motion.div
              initial={{opacity: 0, y: 18}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5, delay: 0.06, ease: EASE}}
              className="lg:col-span-8 space-y-3"
            >
              <p className="text-sm font-semibold text-blue-700">
                Contact DataMizaaj Technologies
              </p>
              <h1 className="font-display font-bold tracking-tight text-slate-900 leading-[1.08] text-[clamp(1.85rem,3.6vw,3.25rem)]">
                Start a Conversation With Our Model Town Team
              </h1>
              <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Tell us what you are building — whether a custom website, technical SEO
                campaign, brand identity system, or social growth engine — and we will
                respond within one business day.
              </p>
            </motion.div>

            <motion.div
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.45, delay: 0.14, ease: EASE}}
              className="lg:col-span-4 lg:text-right text-sm text-slate-500 space-y-1"
            >
              <p className="font-medium text-slate-800">{COMPANY_INFO.shortAddress}</p>
              <p>{COMPANY_INFO.hours}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Two-Column Contact Content */}
      <section className="py-10 sm:py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-start">
            {/* Left Column: Project Inquiry Form */}
            <motion.div
              initial={{opacity: 0, y: 22}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.52, delay: 0.12, ease: EASE}}
              className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-8 lg:p-10"
            >
              <AnimatePresence mode="wait">
                {submittedRecord ? (
                  <motion.div
                    key="submitted"
                    initial={{opacity: 0, y: 12}}
                    animate={{opacity: 1, y: 0}}
                    exit={{opacity: 0, y: -12}}
                    transition={{duration: 0.35, ease: EASE}}
                    className="space-y-6 py-2 sm:py-4"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                      </div>
                      <div className="space-y-1.5">
                        <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                          Inquiry Received
                        </h2>
                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                          Thank you,{' '}
                          <span className="font-semibold text-slate-900">
                            {submittedRecord.name}
                          </span>
                          . Your brief for{' '}
                          <span className="font-semibold text-slate-900">
                            {submittedRecord.service}
                          </span>{' '}
                          has been prepared for our Model Town team. You can also reach us
                          directly at{' '}
                          <a
                            href={COMPANY_INFO.emailHref}
                            className="text-blue-700 font-medium underline break-all"
                          >
                            {COMPANY_INFO.email}
                          </a>{' '}
                          or{' '}
                          <a
                            href={COMPANY_INFO.phoneHref}
                            className="text-blue-700 font-medium font-mono"
                          >
                            {COMPANY_INFO.phoneDisplay}
                          </a>
                          .
                        </p>
                      </div>
                    </div>

                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 space-y-2.5 text-sm">
                      <div className="flex flex-wrap justify-between gap-2">
                        <span className="text-slate-500">Email</span>
                        <span className="font-medium text-slate-900 break-all">
                          {submittedRecord.email}
                        </span>
                      </div>
                      {submittedRecord.phone && (
                        <div className="flex flex-wrap justify-between gap-2">
                          <span className="text-slate-500">Phone</span>
                          <span className="font-mono text-slate-900">
                            {submittedRecord.phone}
                          </span>
                        </div>
                      )}
                      <div className="flex flex-wrap justify-between gap-2">
                        <span className="text-slate-500">Selected Service</span>
                        <span className="font-medium text-slate-900">
                          {submittedRecord.service}
                        </span>
                      </div>
                      <div className="flex flex-wrap justify-between gap-2">
                        <span className="text-slate-500">Timeline</span>
                        <span className="font-medium text-slate-900">
                          {submittedRecord.timeline}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
                      >
                        Send Another Inquiry
                      </button>
                      <a
                        href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                          `Project Inquiry: ${submittedRecord.service}`,
                        )}&body=${encodeURIComponent(
                          `Name: ${submittedRecord.name}\nPhone: ${submittedRecord.phone}\nTimeline: ${submittedRecord.timeline}\n\n${submittedRecord.message}`,
                        )}`}
                        className="min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-slate-700 hover:text-slate-900 border border-slate-200 hover:border-slate-300 rounded-lg transition-colors"
                      >
                        Open in Email App
                      </a>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{opacity: 0}}
                    animate={{opacity: 1}}
                    exit={{opacity: 0}}
                    transition={{duration: 0.25}}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5 sm:space-y-6"
                  >
                    <div className="space-y-1.5">
                      <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                        Project Brief
                      </h2>
                      <p className="text-sm text-slate-600">
                        Share your requirements and our team will prepare a tailored scope
                        and timeline.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-medium text-slate-800"
                        >
                          Full Name <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={values.name}
                          onChange={(e) =>
                            setValues((prev) => ({...prev, name: e.target.value}))
                          }
                          placeholder="Bilal Ahmed"
                          className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 ${
                            errors.name ? 'border-red-500' : 'border-slate-300'
                          }`}
                        />
                        {errors.name && (
                          <p className="flex items-center gap-1.5 text-xs text-red-600 mt-1">
                            <AlertCircle
                              className="w-3.5 h-3.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-medium text-slate-800"
                        >
                          Email Address <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={values.email}
                          onChange={(e) =>
                            setValues((prev) => ({...prev, email: e.target.value}))
                          }
                          placeholder="you@company.com"
                          className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 ${
                            errors.email ? 'border-red-500' : 'border-slate-300'
                          }`}
                        />
                        {errors.email && (
                          <p className="flex items-center gap-1.5 text-xs text-red-600 mt-1">
                            <AlertCircle
                              className="w-3.5 h-3.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-phone"
                          className="block text-sm font-medium text-slate-800"
                        >
                          Phone / WhatsApp
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={values.phone}
                          onChange={(e) =>
                            setValues((prev) => ({...prev, phone: e.target.value}))
                          }
                          placeholder="+92 300 0000000"
                          className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 ${
                            errors.phone ? 'border-red-500' : 'border-slate-300'
                          }`}
                        />
                        {errors.phone && (
                          <p className="flex items-center gap-1.5 text-xs text-red-600 mt-1">
                            <AlertCircle
                              className="w-3.5 h-3.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{errors.phone}</span>
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-timeline"
                          className="block text-sm font-medium text-slate-800"
                        >
                          Target Timeline
                        </label>
                        <select
                          id="contact-timeline"
                          value={values.timeline}
                          onChange={(e) =>
                            setValues((prev) => ({...prev, timeline: e.target.value}))
                          }
                          className="w-full min-h-[44px] px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
                        >
                          {TIMELINE_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-service"
                        className="block text-sm font-medium text-slate-800"
                      >
                        Service Needed
                      </label>
                      <select
                        id="contact-service"
                        value={values.service}
                        onChange={(e) =>
                          setValues((prev) => ({...prev, service: e.target.value}))
                        }
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
                      >
                        {SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium text-slate-800"
                      >
                        Project Details <span className="text-red-600">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={values.message}
                        onChange={(e) =>
                          setValues((prev) => ({...prev, message: e.target.value}))
                        }
                        placeholder="Briefly describe your website, SEO goals, design requirements, or marketing campaign targets..."
                        className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 ${
                          errors.message ? 'border-red-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.message && (
                        <p className="flex items-center gap-1.5 text-xs text-red-600 mt-1">
                          <AlertCircle
                            className="w-3.5 h-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    <motion.button
                      type="submit"
                      whileHover={{y: -1}}
                      whileTap={{scale: 0.98}}
                      className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Submit Project Inquiry</span>
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Right Column: Direct Contact Information (stacked on mobile, 2-up on tablet, stacked sidebar on desktop) */}
            <div className="lg:col-span-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
              <motion.div
                initial={{opacity: 0, y: 22}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.52, delay: 0.18, ease: EASE}}
                className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 lg:p-8 space-y-6"
              >
                <div className="space-y-1">
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    Direct Contact Details
                  </h2>
                  <p className="text-sm text-slate-600">
                    Reach our Model Town studio directly by phone, email, or visit in
                    person.
                  </p>
                </div>

                <div className="divide-y divide-slate-200 border-t border-slate-200">
                  <div className="py-4 flex items-start gap-3.5">
                    <MapPin
                      className="w-5 h-5 text-blue-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="space-y-0.5">
                      <p className="text-xs font-medium text-slate-500">Office Address</p>
                      <p className="text-sm font-semibold text-slate-900">
                        {COMPANY_INFO.address}
                      </p>
                    </div>
                  </div>

                  <div className="py-4 flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <Phone
                        className="w-5 h-5 text-blue-700 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="space-y-0.5 min-w-0">
                        <p className="text-xs font-medium text-slate-500">
                          Phone &amp; WhatsApp
                        </p>
                        <a
                          href={COMPANY_INFO.phoneHref}
                          className="text-sm font-semibold font-mono tabular-nums text-slate-900 hover:text-blue-700 transition-colors break-all"
                        >
                          {COMPANY_INFO.phoneDisplay}
                        </a>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy('phone', COMPANY_INFO.phoneDisplay)}
                      aria-label="Copy phone number"
                      className="inline-flex items-center gap-1 min-h-[36px] px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors shrink-0 cursor-pointer"
                    >
                      {copiedField === 'phone' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="py-4 flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <Mail
                        className="w-5 h-5 text-blue-700 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="space-y-0.5 min-w-0">
                        <p className="text-xs font-medium text-slate-500">Email</p>
                        <a
                          href={COMPANY_INFO.emailHref}
                          className="text-sm font-semibold text-slate-900 hover:text-blue-700 transition-colors break-all"
                        >
                          {COMPANY_INFO.email}
                        </a>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy('email', COMPANY_INFO.email)}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1 min-h-[36px] px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors shrink-0 cursor-pointer"
                    >
                      {copiedField === 'email' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="pt-4 flex items-start gap-3.5">
                    <Clock
                      className="w-5 h-5 text-blue-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="space-y-0.5">
                      <p className="text-xs font-medium text-slate-500">Studio Hours</p>
                      <p className="text-sm font-medium text-slate-900">
                        {COMPANY_INFO.hours}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{opacity: 0, y: 22}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.52, delay: 0.24, ease: EASE}}
                className="bg-slate-900 text-slate-100 rounded-2xl p-5 sm:p-7 lg:p-8 space-y-3 flex flex-col justify-center"
              >
                <p className="text-xs font-semibold text-blue-400">
                  Careers &amp; HR Inquiries
                </p>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Looking to collaborate with DataMizaaj Technologies as a developer,
                  SEO analyst, graphic designer, or media buyer? Send your portfolio to{' '}
                  <a
                    href={COMPANY_INFO.emailHref}
                    className="text-white font-semibold underline break-all"
                  >
                    {COMPANY_INFO.email}
                  </a>
                  .
                </p>
              </motion.div>
            </div>
          </div>

          {/* Interactive Google Map Section */}
          <motion.div
            initial={{opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={VIEWPORT}
            transition={{duration: 0.55, ease: EASE}}
            className="space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                  Find Us in Model Town, Lahore
                </h2>
                <p className="text-sm text-slate-600">
                  Interactive location map for {COMPANY_INFO.address}.
                </p>
              </div>
            </div>

            <ModelTownMap quotaExceeded={quotaExceeded} />
          </motion.div>
        </div>
      </section>
    </main>
  );
}
