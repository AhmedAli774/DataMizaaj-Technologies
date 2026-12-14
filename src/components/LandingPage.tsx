import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowRight, ArrowUpRight, Check, MapPin, Phone, Mail} from 'lucide-react';
import {
  CASE_STUDIES,
  COMPANY_INFO,
  HERO_MEDIA,
  PROCESS_STEPS,
  SERVICES,
  STUDIO_METRICS,
  TESTIMONIALS,
} from '../data/agencyData';
import {BrandLogo} from './BrandLogo';
import {ResilientImage} from './ResilientImage';

interface LandingPageProps {
  onOpenContact: (preselectedService?: string) => void;
}

type ServiceFilter = 'all' | 'web-seo' | 'design-social';

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const VIEWPORT = {once: true, amount: 0.12};

const FILTER_TABS: {id: ServiceFilter; label: string}[] = [
  {id: 'all', label: 'All Services'},
  {id: 'web-seo', label: 'Web & SEO'},
  {id: 'design-social', label: 'Design & Social'},
];

export function LandingPage({onOpenContact}: LandingPageProps) {
  const [filter, setFilter] = useState<ServiceFilter>('all');

  const visibleServices =
    filter === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === filter);

  const scrollToServices = () => {
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <main id="top" className="bg-slate-50 text-slate-900">
      {/* 1. HERO SECTION */}
      <section className="pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-stretch">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-between py-1">
              <div className="space-y-5 sm:space-y-6">
                <motion.div
                  initial={{opacity: 0, y: 12}}
                  animate={{opacity: 1, y: 0}}
                  transition={{duration: 0.45, ease: EASE}}
                  className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm font-medium text-slate-500"
                >
                  <span className="text-blue-700 font-semibold">
                    DataMizaaj Technologies
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Model Town, Lahore</span>
                  <span aria-hidden="true">·</span>
                  <span>IT &amp; Digital Growth Studio</span>
                </motion.div>

                <motion.h1
                  initial={{opacity: 0, y: 18}}
                  animate={{opacity: 1, y: 0}}
                  transition={{duration: 0.55, delay: 0.08, ease: EASE}}
                  className="font-display font-bold tracking-tight text-slate-900 leading-[1.08] text-[clamp(1.95rem,4.2vw,3.65rem)]"
                >
                  Web Engineering, Search Visibility &amp; Brand Growth Under One Roof
                </motion.h1>

                <motion.p
                  initial={{opacity: 0, y: 16}}
                  animate={{opacity: 1, y: 0}}
                  transition={{duration: 0.55, delay: 0.16, ease: EASE}}
                  className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed max-w-xl"
                >
                  We partner with ambitious companies to build fast custom websites,
                  capture high-intent organic traffic through technical SEO, craft
                  cohesive graphic identities, and run profitable social media
                  campaigns.
                </motion.p>

                <motion.div
                  initial={{opacity: 0, y: 14}}
                  animate={{opacity: 1, y: 0}}
                  transition={{duration: 0.5, delay: 0.24, ease: EASE}}
                  className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-1"
                >
                  <motion.button
                    type="button"
                    whileHover={{y: -1}}
                    whileTap={{scale: 0.98}}
                    onClick={() => onOpenContact()}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm sm:text-base font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                  >
                    <span>Schedule a Consultation</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </motion.button>

                  <motion.button
                    type="button"
                    whileTap={{scale: 0.98}}
                    onClick={scrollToServices}
                    className="inline-flex items-center justify-center gap-1.5 px-5 py-3 min-h-[44px] text-sm sm:text-base font-medium text-slate-700 hover:text-slate-900 border border-slate-200 hover:border-slate-300 bg-white rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                  >
                    <span>Explore Services</span>
                  </motion.button>
                </motion.div>
              </div>

              <motion.div
                initial={{opacity: 0}}
                animate={{opacity: 1}}
                transition={{duration: 0.5, delay: 0.32, ease: EASE}}
                className="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-500"
              >
                <span>Website Development</span>
                <span aria-hidden="true">/</span>
                <span>Technical SEO</span>
                <span aria-hidden="true">/</span>
                <span>Graphic Design</span>
                <span aria-hidden="true">/</span>
                <span>Social Media Marketing</span>
              </motion.div>
            </div>

            {/* Right Hero Media Column */}
            <motion.div
              initial={{opacity: 0, scale: 0.97, y: 14}}
              animate={{opacity: 1, scale: 1, y: 0}}
              transition={{duration: 0.65, delay: 0.12, ease: EASE}}
              className="lg:col-span-6 flex"
            >
              <div className="w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                <ResilientImage
                  src={HERO_MEDIA.image}
                  alt={HERO_MEDIA.alt}
                  fallbackTitle="DataMizaaj Technologies Studio"
                  className="w-full h-60 sm:h-80 md:h-96 lg:h-full object-cover"
                />
              </div>
            </motion.div>
          </div>

          {/* Full-width 4-column KPI strip below hero split */}
          <div className="mt-10 sm:mt-14 pt-8 sm:pt-10 border-t border-slate-200 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            {STUDIO_METRICS.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{opacity: 0, y: 16}}
                whileInView={{opacity: 1, y: 0}}
                viewport={VIEWPORT}
                transition={{duration: 0.45, delay: index * 0.07, ease: EASE}}
                className="space-y-1.5"
              >
                <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">
                  {metric.value}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-snug">
                  {metric.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. CORE SERVICES SECTION */}
      <section id="services" className="py-14 sm:py-20 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={VIEWPORT}
            transition={{duration: 0.5, ease: EASE}}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 sm:pb-10 border-b border-slate-200"
          >
            <div className="space-y-3 max-w-2xl">
              <p className="text-sm font-semibold text-blue-700">Core Capabilities</p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900">
                Four Integrated Disciplines Built for Measurable Growth
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Instead of coordinating separate freelancers for code, search rankings,
                visuals, and paid campaigns, DataMizaaj Technologies delivers everything
                from one aligned team.
              </p>
            </div>

            {/* Functional Segmented Filter Controls */}
            <div
              role="tablist"
              aria-label="Filter services by discipline"
              className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start lg:self-auto max-w-full overflow-x-auto shrink-0"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setFilter(tab.id)}
                    className={`relative px-3.5 py-2 min-h-[40px] text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive ? 'text-slate-900' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="serviceFilterIndicator"
                        transition={{duration: 0.22, ease: EASE}}
                        className="absolute inset-0 bg-white rounded-md shadow-sm"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Responsive Bento Grid of Services (1 col mobile, 2 col tablet, 7/5 desktop) */}
          <motion.div
            layout
            className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {visibleServices.map((service, index) => {
                const isWide =
                  filter === 'all' ? index === 0 || index === 3 : index === 0;
                return (
                  <motion.article
                    key={service.id}
                    layout
                    initial={{opacity: 0, y: 24}}
                    whileInView={{opacity: 1, y: 0}}
                    exit={{opacity: 0, scale: 0.97}}
                    viewport={VIEWPORT}
                    transition={{
                      duration: 0.48,
                      delay: index * 0.08,
                      ease: EASE,
                    }}
                    whileHover={{y: -4}}
                    className={`${
                      isWide ? 'lg:col-span-7' : 'lg:col-span-5'
                    } bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between transition-colors hover:border-slate-300`}
                  >
                    <div>
                      <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 border-b border-slate-200">
                        <ResilientImage
                          src={service.image}
                          alt={service.imageAlt}
                          fallbackTitle={service.title}
                          className="w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
                        />
                      </div>

                      <div className="p-5 sm:p-7 lg:p-8 space-y-4">
                        <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                          <span className="font-mono tabular-nums text-blue-700 font-semibold">
                            {service.number}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{service.categoryLabel}</span>
                        </div>

                        <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                          {service.number}. {service.title}
                        </h3>

                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                          {service.summary}
                        </p>

                        <ul className="pt-2 space-y-2.5 border-t border-slate-100">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-slate-700"
                            >
                              <Check
                                className="w-4 h-4 text-blue-700 shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="px-5 sm:px-7 lg:px-8 pb-6 sm:pb-7 lg:pb-8 pt-1">
                      <button
                        type="button"
                        onClick={() => onOpenContact(service.title)}
                        className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-semibold text-blue-700 hover:text-blue-800 transition-colors cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded"
                      >
                        <span>Discuss {service.title}</span>
                        <ArrowUpRight
                          className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 3. CASE STUDIES & PROOF OF IMPACT */}
      <section id="work" className="py-14 sm:py-20 lg:py-24 bg-slate-950 text-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={VIEWPORT}
            transition={{duration: 0.5, ease: EASE}}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 sm:pb-10 border-b border-slate-800"
          >
            <div className="space-y-3 max-w-2xl">
              <p className="text-sm font-semibold text-blue-400">
                Selected Client Outcomes
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
                Results Backed by Speed, Search Share, and Revenue
              </h2>
            </div>
            <motion.button
              type="button"
              whileHover={{y: -1}}
              whileTap={{scale: 0.98}}
              onClick={() => onOpenContact()}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-slate-950 bg-white hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
            >
              <span>Request Case Study Walkthrough</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </motion.button>
          </motion.div>

          <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CASE_STUDIES.map((study, index) => (
              <motion.article
                key={study.id}
                initial={{opacity: 0, y: 24}}
                whileInView={{opacity: 1, y: 0}}
                viewport={VIEWPORT}
                transition={{duration: 0.48, delay: index * 0.09, ease: EASE}}
                whileHover={{y: -3}}
                className={`${
                  index === 2 ? 'md:col-span-2 lg:col-span-1' : ''
                } bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-6`}
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 tracking-[0.01em]">
                    <span>{study.sector}</span>
                    <span aria-hidden="true">·</span>
                    <span>{study.serviceLine}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-white tracking-tight">
                    {study.client}
                  </h3>

                  <p className="text-sm text-slate-300 leading-relaxed tracking-[0.01em]">
                    {study.summary}
                  </p>
                </div>

                <div className="pt-5 border-t border-slate-800">
                  <p className="font-mono tabular-nums text-2xl font-semibold text-blue-400">
                    {study.metric}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">{study.timeframe}</p>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Client Testimonials */}
          <div className="mt-10 sm:mt-14 pt-10 sm:pt-12 border-t border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {TESTIMONIALS.map((item, index) => (
              <motion.blockquote
                key={item.author}
                initial={{opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                viewport={VIEWPORT}
                transition={{duration: 0.5, delay: index * 0.1, ease: EASE}}
                className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6"
              >
                <p className="text-sm sm:text-base lg:text-lg text-slate-200 leading-relaxed tracking-[0.01em]">
                  “{item.quote}”
                </p>
                <footer className="text-sm">
                  <p className="font-semibold text-white">{item.author}</p>
                  <p className="text-slate-400">
                    {item.role} · {item.company}
                  </p>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ABOUT, PROCESS & BRAND IDENTITY */}
      <section id="about" className="py-14 sm:py-20 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Process Workflow */}
            <div className="lg:col-span-7 space-y-8">
              <motion.div
                initial={{opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                viewport={VIEWPORT}
                transition={{duration: 0.5, ease: EASE}}
                className="space-y-3"
              >
                <p className="text-sm font-semibold text-blue-700">
                  How DataMizaaj Works
                </p>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900">
                  Structured Execution From First Audit to Launch
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                  Based in Model Town, Lahore, DataMizaaj Technologies combines
                  software engineers, technical SEO specialists, brand designers, and
                  performance marketers into a single accountable delivery unit.
                </p>
              </motion.div>

              <div className="divide-y divide-slate-200 border-y border-slate-200">
                {PROCESS_STEPS.map((step, index) => (
                  <motion.div
                    key={step.number}
                    initial={{opacity: 0, x: -14}}
                    whileInView={{opacity: 1, x: 0}}
                    viewport={VIEWPORT}
                    transition={{duration: 0.45, delay: index * 0.08, ease: EASE}}
                    className="py-5 sm:py-6 grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-6 items-baseline"
                  >
                    <div className="sm:col-span-4 flex items-center gap-3">
                      <span className="font-mono tabular-nums text-sm font-semibold text-blue-700">
                        {step.number}.
                      </span>
                      <h3 className="font-display text-base sm:text-lg font-bold text-slate-900">
                        {step.title}
                      </h3>
                    </div>
                    <p className="sm:col-span-8 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {step.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right: Brand Mark Showcase & Direct Studio Card */}
            <motion.div
              initial={{opacity: 0, y: 24}}
              whileInView={{opacity: 1, y: 0}}
              viewport={VIEWPORT}
              transition={{duration: 0.55, delay: 0.1, ease: EASE}}
              className="lg:col-span-5 space-y-6"
            >
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-7 lg:p-8 space-y-6">
                <div className="space-y-2.5">
                  <p className="text-xs font-medium text-slate-500">
                    Studio Identity &amp; Mark
                  </p>
                  <div className="py-4 px-4 sm:px-5 bg-white border border-slate-200 rounded-xl flex items-center justify-between gap-4 overflow-hidden">
                    <BrandLogo variant="light" />
                  </div>
                  <div className="py-4 px-4 sm:px-5 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between gap-4 overflow-hidden">
                    <BrandLogo variant="dark" />
                  </div>
                </div>

                <div className="space-y-3 pt-2 border-t border-slate-200 text-sm text-slate-600">
                  <div className="flex items-start gap-2.5">
                    <MapPin
                      className="w-4 h-4 text-blue-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{COMPANY_INFO.address}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone
                      className="w-4 h-4 text-blue-700 shrink-0"
                      aria-hidden="true"
                    />
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="font-mono tabular-nums text-slate-900 hover:text-blue-700 transition-colors"
                    >
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Mail
                      className="w-4 h-4 text-blue-700 shrink-0"
                      aria-hidden="true"
                    />
                    <a
                      href={COMPANY_INFO.emailHref}
                      className="text-slate-900 hover:text-blue-700 transition-colors break-all"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <motion.button
                  type="button"
                  whileHover={{y: -1}}
                  whileTap={{scale: 0.98}}
                  onClick={() => onOpenContact()}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 py-3 px-5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                >
                  <span>Visit Full Contact Page &amp; Map</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. FINAL CONVERSION BAND */}
      <section className="py-12 sm:py-16 lg:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{opacity: 0, y: 24, scale: 0.98}}
            whileInView={{opacity: 1, y: 0, scale: 1}}
            viewport={VIEWPORT}
            transition={{duration: 0.55, ease: EASE}}
            className="bg-slate-900 text-white rounded-2xl p-6 sm:p-10 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8"
          >
            <div className="space-y-3 max-w-2xl">
              <p className="text-sm font-semibold text-blue-400">
                Ready to Start Your Next Project?
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
                Let DataMizaaj Technologies Engineer Your Web, SEO &amp; Brand Growth
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Visit our dedicated Contact Us page to submit your project scope, reach
                our Model Town studio directly, or get turn-by-turn directions.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <motion.button
                type="button"
                whileHover={{y: -1}}
                whileTap={{scale: 0.98}}
                onClick={() => onOpenContact()}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Open Contact Us Page</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
