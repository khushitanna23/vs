import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FrameworkAndOutcomes } from './components/FrameworkAndOutcomes';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { ComparisonAndJourney } from './components/ComparisonAndJourney';
import { CurriculumAndMentorship } from './components/CurriculumAndMentorship';
import { FaqAndAdmissions } from './components/FaqAndAdmissions';
import { FooterAndStickyBar } from './components/FooterAndStickyBar';

export function App() {
  return (
    <div className="min-h-screen bg-[#070b0a] text-[#faf6ee]">
      <Navbar />
      <main>
        <HeroSection />
        <FrameworkAndOutcomes />
        <ProjectsShowcase />
        <ComparisonAndJourney />
        <CurriculumAndMentorship />
        <FaqAndAdmissions />
      </main>
      <FooterAndStickyBar />
    </div>
  );
}

export default App;
