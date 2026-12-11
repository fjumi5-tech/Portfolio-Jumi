import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProfileSection } from './components/ProfileSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SystemsSection } from './components/SystemsSection';
import { ScholarshipSection } from './components/ScholarshipSection';
import { ContactSection } from './components/ContactSection';

type ThemeMode = 'light' | 'dark';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
      return 'dark';
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('jumi-portfolio-theme', theme);
    } catch {
      // Ignore storage write restriction errors
    }
  }, [theme]);

  return (
    <div className="min-h-screen bg-surface text-on-surface selection:bg-secondary-container selection:text-on-secondary-container">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-on-primary"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection theme={theme} onToggleTheme={setTheme} />
        <ProfileSection />
        <ExperienceSection />
        <SystemsSection />
        <ScholarshipSection />
      </main>

      <ContactSection theme={theme} onToggleTheme={setTheme} />
    </div>
  );
}
