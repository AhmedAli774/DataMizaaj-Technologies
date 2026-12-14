import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {Menu, X} from 'lucide-react';
import {BrandLogo} from './BrandLogo';

export type AppView = 'landing' | 'contact';

interface HeaderProps {
  activeView: AppView;
  onNavigateLanding: (sectionId?: string) => void;
  onNavigateContact: () => void;
}

const LANDING_LINKS = [
  {label: 'Home', sectionId: 'top'},
  {label: 'Services', sectionId: 'services'},
  {label: 'Work', sectionId: 'work'},
  {label: 'About', sectionId: 'about'},
];

export function Header({
  activeView,
  onNavigateLanding,
  onNavigateContact,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLandingClick = (sectionId?: string) => {
    setMobileOpen(false);
    onNavigateLanding(sectionId);
  };

  const handleContactClick = () => {
    setMobileOpen(false);
    onNavigateContact();
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4 md:gap-6 lg:gap-8">
        {/* Zone 1: Brand wordmark only */}
        <button
          type="button"
          onClick={() => handleLandingClick('top')}
          className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded-lg py-1 whitespace-nowrap shrink-0 cursor-pointer"
          aria-label="DataMizaaj Technologies Home"
        >
          <BrandLogo variant="light" />
        </button>

        {/* Zone 2: 5 concise single-line text nav links (tablet & desktop) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-4 lg:gap-7 text-sm font-medium text-slate-600"
        >
          {LANDING_LINKS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleLandingClick(item.sectionId)}
              className="relative py-1 text-slate-600 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-blue-700 hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded"
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={handleContactClick}
            className={`relative py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:bg-blue-700 after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded ${
              activeView === 'contact'
                ? 'text-blue-700 font-semibold after:w-full'
                : 'text-slate-600 hover:text-slate-900 after:w-0 hover:after:w-full'
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: 1 primary action (tablet/desktop) + mobile menu toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <motion.button
            type="button"
            whileTap={{scale: 0.97}}
            onClick={handleContactClick}
            className="hidden md:inline-flex items-center justify-center px-3.5 lg:px-4 py-2 text-xs lg:text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
          >
            Start a Project
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Animated mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{opacity: 0, y: -8}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -8}}
            transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
            className="md:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-1 shadow-sm"
          >
            {LANDING_LINKS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLandingClick(item.sectionId)}
                className="flex items-center w-full min-h-[44px] text-left px-3 py-2.5 text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={handleContactClick}
              className={`flex items-center w-full min-h-[44px] text-left px-3 py-2.5 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                activeView === 'contact'
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              Contact Us
            </button>
            <div className="pt-2">
              <button
                type="button"
                onClick={handleContactClick}
                className="w-full min-h-[44px] py-2.5 px-4 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
              >
                Start a Project
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
