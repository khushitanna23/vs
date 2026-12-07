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

export function App() {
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
        <FaqAndAdmissions />
      </main>
      <FooterAndStickyBar />
    </div>
  );
}

export default App;
