import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-zinc-50 dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 transition-colors duration-300 relative selection:bg-indigo-500/25 selection:text-indigo-700 dark:selection:text-indigo-200 overflow-x-clip">
          {/* Subtle architectural grain */}
          <div className="fixed inset-0 bg-noise pointer-events-none z-0" aria-hidden="true" />

          {/* Scroll Progress Hairline */}
          <ScrollProgress />

          {/* Sticky Top Navigation */}
          <Navbar />

          {/* 7 Ordered Sections */}
          <main id="main-content" tabIndex={-1} className="relative z-10">
            <Hero />
            <About />
            <ProjectsSection />
            <SkillsSection />
            <ExperienceTimeline />
            <CertificationsSection />
            <ContactSection />
          </main>

          {/* Footer */}
          <Footer />
        </div>
      </MotionConfig>
    </ThemeProvider>
  );
}

export default App;
