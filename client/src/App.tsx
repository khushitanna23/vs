import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TimelineSection, LearningOutcomesSection } from './components/FrameworkAndOutcomes';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import {
  ComparisonSection,
  BeforeAfterSection,
  SecretsSection,
  ShouldJoinAndValuesSection,
} from './components/ComparisonAndJourney';
import { CurriculumAndMentorship } from './components/CurriculumAndMentorship';
import { FaqAndAdmissions } from './components/FaqAndAdmissions';
import { FooterAndStickyBar } from './components/FooterAndStickyBar';
import { ThankYouPage } from './components/ThankYouPage';
import type { RegistrationDetails } from './data/vedancoData';

const REGISTRATION_STORAGE_KEY = 'vedanco_last_registration';

function readStoredRegistration(): RegistrationDetails | null {
  try {
    const raw = window.sessionStorage.getItem(REGISTRATION_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as RegistrationDetails) : null;
  } catch {
    return null;
  }
}

export function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);
  const [registration, setRegistration] = useState<RegistrationDetails | null>(() =>
    readStoredRegistration()
  );

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateHome = (scrollToAdmissions = false) => {
    window.history.pushState({}, '', scrollToAdmissions ? '/#admissions' : '/');
    setPathname('/');
    if (scrollToAdmissions) {
      setTimeout(() => {
        const el = document.getElementById('admissions');
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleRegistrationSuccess = (details: RegistrationDetails) => {
    setRegistration(details);
    try {
      window.sessionStorage.setItem(REGISTRATION_STORAGE_KEY, JSON.stringify(details));
    } catch {
      // Ignore storage errors
    }
    window.history.pushState({}, '', '/thank-you');
    setPathname('/thank-you');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleRegistrationUpdated = (updates: Partial<RegistrationDetails>) => {
    setRegistration((prev) => {
      if (!prev) return prev;
      const next = { ...prev, ...updates };
      try {
        window.sessionStorage.setItem(REGISTRATION_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  if (pathname === '/thank-you') {
    return (
      <ThankYouPage
        registration={registration}
        onBackHome={() => navigateHome(false)}
        onRegisterClick={() => navigateHome(true)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#071209] text-[#FEFAEE]">
      <Navbar />
      <main>
        <HeroSection />
        <TimelineSection />
        <ProjectsShowcase />
        <ComparisonSection />
        <LearningOutcomesSection />
        <BeforeAfterSection />
        <SecretsSection />
        <ShouldJoinAndValuesSection />
        <CurriculumAndMentorship />
        <FaqAndAdmissions
          onRegistrationSuccess={handleRegistrationSuccess}
          onRegistrationUpdated={handleRegistrationUpdated}
        />
      </main>
      <FooterAndStickyBar />
    </div>
  );
}

export default App;
