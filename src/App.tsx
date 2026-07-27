import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { AboutSection } from './components/AboutSection';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { EducationSection } from './components/EducationSection';
import { SkillsMatrix } from './components/SkillsMatrix';
import { AxionixCloudLab } from './components/AxionixCloudLab';
import { ProjectShowcase } from './components/ProjectShowcase';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  const handleJumpToTerminal = () => {
    const termEl = document.getElementById('terminal');
    if (termEl) {
      termEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-cyan-500 selection:text-black font-['Inter'] relative overflow-x-hidden">
        
        {/* Navigation */}
        <Navbar 
          onOpenQuickTerminal={handleJumpToTerminal} 
        />

        {/* Main Content Modules */}
        <main className="flex-1 w-full">
          <Hero onOpenQuickTerminal={handleJumpToTerminal} />
          <InteractiveTerminal />
          <AboutSection />
          <AxionixCloudLab />
          <ExperienceTimeline />
          <EducationSection />
          <SkillsMatrix />
          <ProjectShowcase />
          <ContactSection />
        </main>

        {/* Footer */}
        <Footer onOpenQuickTerminal={handleJumpToTerminal} />

      </div>
    </LanguageProvider>
  );
}

export default App;
