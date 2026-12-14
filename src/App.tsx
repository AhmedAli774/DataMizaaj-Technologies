import {useCallback, useEffect, useState} from 'react';
import {MotionConfig} from 'motion/react';
import {Header, type AppView} from './components/Header';
import {LandingPage} from './components/LandingPage';
import {ContactPage} from './components/ContactPage';
import {Footer} from './components/Footer';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>(() =>
    window.location.hash === '#contact' ? 'contact' : 'landing',
  );
  const [preselectedService, setPreselectedService] = useState<string | undefined>(
    undefined,
  );
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  // Listen for Google Maps Platform Demo Key quota exceeded events
  useEffect(() => {
    const handleQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  // Sync browser hash navigation
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#contact') {
        setActiveView('contact');
      } else {
        setActiveView('landing');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateToLanding = useCallback((sectionId?: string) => {
    setActiveView('landing');
    if (sectionId && sectionId !== 'top') {
      window.history.replaceState(null, '', `#${sectionId}`);
      requestAnimationFrame(() => {
        setTimeout(() => {
          const target = document.getElementById(sectionId);
          if (target) {
            target.scrollIntoView({behavior: 'smooth'});
          }
        }, 50);
      });
    } else {
      window.history.replaceState(null, '', '#top');
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  }, []);

  const navigateToContact = useCallback((serviceName?: string) => {
    setPreselectedService(serviceName);
    setActiveView('contact');
    window.history.replaceState(null, '', '#contact');
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 overflow-x-clip">
        {quotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}

        <Header
          activeView={activeView}
          onNavigateLanding={navigateToLanding}
          onNavigateContact={() => navigateToContact()}
        />

        <div className="flex-1">
          {activeView === 'landing' ? (
            <LandingPage onOpenContact={navigateToContact} />
          ) : (
            <ContactPage
              initialService={preselectedService}
              onBackToLanding={() => navigateToLanding('top')}
              quotaExceeded={quotaExceeded}
            />
          )}
        </div>

        <Footer
          onNavigateLanding={navigateToLanding}
          onNavigateContact={() => navigateToContact()}
        />
      </div>
    </MotionConfig>
  );
}
