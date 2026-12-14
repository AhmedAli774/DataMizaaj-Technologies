import {motion} from 'motion/react';
import {BrandLogo} from './BrandLogo';
import {COMPANY_INFO} from '../data/agencyData';

interface FooterProps {
  onNavigateLanding: (sectionId?: string) => void;
  onNavigateContact: () => void;
}

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Footer({onNavigateLanding, onNavigateContact}: FooterProps) {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <motion.div
        initial={{opacity: 0, y: 20}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, amount: 0.15}}
        transition={{duration: 0.5, ease: EASE}}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 pb-10 sm:pb-12 border-b border-slate-800/80">
          <div className="sm:col-span-2 lg:col-span-5 space-y-4">
            <button
              type="button"
              onClick={() => onNavigateLanding('top')}
              className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg cursor-pointer"
            >
              <BrandLogo variant="dark" />
            </button>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm tracking-[0.01em]">
              IT engineering and digital growth studio in Model Town, Lahore delivering
              custom websites, search engine optimization, graphic identity, and social
              campaigns.
            </p>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white tracking-wide">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateLanding('top')}
                  className="py-1 text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateLanding('services')}
                  className="py-1 text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateLanding('work')}
                  className="py-1 text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  Case Studies
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateLanding('about')}
                  className="py-1 text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  Process &amp; About
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onNavigateContact}
                  className="py-1 text-blue-400 hover:text-blue-300 font-medium transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white tracking-wide">
              Model Town Studio
            </h3>
            <div className="space-y-2.5 text-sm text-slate-400">
              <p>{COMPANY_INFO.address}</p>
              <p>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="text-slate-200 hover:text-white transition-colors font-mono tabular-nums"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="text-slate-200 hover:text-white transition-colors break-all"
                >
                  {COMPANY_INFO.email}
                </a>
              </p>
              <p className="text-xs text-slate-500">{COMPANY_INFO.hours}</p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} DataMizaaj Technologies. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>Website Development</span>
            <span aria-hidden="true">·</span>
            <span>SEO</span>
            <span aria-hidden="true">·</span>
            <span>Graphic Design</span>
            <span aria-hidden="true">·</span>
            <span>Social Media Marketing</span>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
