import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { SoundProvider } from './context/SoundContext';
import { LoadingScreen } from './components/LoadingScreen';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { EngineeringStudio } from './components/EngineeringStudio';
import { CertificationsSection } from './components/CertificationsSection';
import { GithubSection } from './components/GithubSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

function App() {
  return (
    <ThemeProvider>
      <SoundProvider>
        <MotionConfig reducedMotion="user">
          <div className="min-h-screen bg-slate-50 dark:bg-dark-bg text-slate-900 dark:text-slate-100 transition-colors duration-300 relative selection:bg-brand-500/30 selection:text-brand-300 overflow-x-clip">
            {/* Subtle film grain overlay preventing dark radial banding */}
            <div className="fixed inset-0 bg-noise pointer-events-none z-0" aria-hidden="true" />

            {/* Editorial Initial Load Reveal */}
            <LoadingScreen />

            {/* Interactive Custom Cursor (Desktop fine pointers only) */}
            <CustomCursor />

            {/* Scroll Progress Hairline */}
            <ScrollProgress />

            {/* Fixed Sticky Header Navigation */}
            <Navbar />

            {/* Main Content Flow */}
            <main id="main-content" tabIndex={-1} className="relative z-10">
              <Hero />
              <About />
              <ProjectsSection />
              <SkillsSection />
              <ExperienceTimeline />
              <EngineeringStudio />
              <CertificationsSection />
              <GithubSection />
              <ContactSection />
            </main>

            {/* Footer */}
            <Footer />
          </div>
        </MotionConfig>
      </SoundProvider>
    </ThemeProvider>
  );
}

export default App;
