import { useEffect, useState, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuroraCursor } from './components/AuroraCursor';
import { KineticMarquee } from './components/KineticMarquee';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { ExpertiseSection } from './sections/ExpertiseSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { OperationalPlaybookSection } from './sections/OperationalPlaybookSection';
import { WorkflowSection } from './sections/WorkflowSection';
import { LearningSection } from './sections/LearningSection';
import { ContactSection } from './sections/ContactSection';
import defaultPortfolio from '../server/data/portfolio.json';

// Code-split heavy Three.js background and Admin CMS out of the initial critical bundle
const RobotBackground = lazy(() =>
  import('./components/RobotBackground').then((m) => ({ default: m.RobotBackground }))
);
const AdminPage = lazy(() =>
  import('./pages/AdminPage').then((m) => ({ default: m.AdminPage }))
);

function PortfolioHome({ data }) {
  const [mount3D, setMount3D] = useState(false);

  useEffect(() => {
    // Defer 3D background until after initial paint / idle time for fast FCP & LCP
    const win = window;
    if ('requestIdleCallback' in win) {
      const id = win.requestIdleCallback(() => setMount3D(true), { timeout: 1200 });
      return () => win.cancelIdleCallback(id);
    }
    const timer = setTimeout(() => setMount3D(true), 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#080B14] text-[#F8FAFC] selection:bg-[#6366F1]/30 relative">
      {mount3D && (
        <Suspense fallback={null}>
          <RobotBackground />
        </Suspense>
      )}
      <AuroraCursor />

      {/* Lightweight static GPU-free ambient glows (replaces costly animated blur-140px layers) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            'radial-gradient(650px circle at 20% 22%, rgba(114, 92, 255, 0.12), transparent 60%), radial-gradient(600px circle at 82% 72%, rgba(32, 217, 232, 0.1), transparent 60%)',
        }}
      />

      <Navbar />
      <main>
        <HeroSection data={data?.hero} />
        <KineticMarquee />
        <AboutSection data={data?.about} />
        <ExpertiseSection />
        <ExperienceSection />
        <ProjectsSection customProjects={data?.projects} />
        <OperationalPlaybookSection />
        <WorkflowSection />
        <LearningSection />
        <ContactSection data={data?.hero} />
      </main>
      <Footer data={data?.hero} />
    </div>
  );
}

export function App() {
  const [portfolioData, setPortfolioData] = useState(defaultPortfolio);

  useEffect(() => {
    fetch('/api/portfolio')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) setPortfolioData(data);
      })
      .catch(() => {
        // Fallback to local defaultPortfolio if backend is not running
      });
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PortfolioHome data={portfolioData} />} />
        <Route
          path="/admin"
          element={
            <Suspense
              fallback={
                <div className="min-h-screen bg-[#080B16] text-[#94A3B8] flex items-center justify-center font-mono text-sm">
                  Loading Admin CMS...
                </div>
              }
            >
              <AdminPage data={portfolioData} onSave={setPortfolioData} />
            </Suspense>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
