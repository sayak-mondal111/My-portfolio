import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import { RobotBackground } from './components/RobotBackground';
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
import { AdminPage } from './pages/AdminPage';
import defaultPortfolio from '../server/data/portfolio.json';

function PortfolioHome({ data }) {
  return (
    <div className="min-h-screen bg-[#080B14] text-[#F8FAFC] selection:bg-[#6366F1]/30 relative">
      <RobotBackground />
      <AuroraCursor />

      {/* Breathing ambient background orbs */}
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 30, 0], y: [0, -25, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none fixed top-1/4 left-1/4 w-[420px] h-[420px] rounded-full bg-[#6366F1]/8 blur-[140px] -z-10"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, -30, 0], y: [0, 25, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none fixed bottom-1/4 right-1/4 w-[380px] h-[380px] rounded-full bg-[#06B6D4]/8 blur-[140px] -z-10"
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
          element={<AdminPage data={portfolioData} onSave={setPortfolioData} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
