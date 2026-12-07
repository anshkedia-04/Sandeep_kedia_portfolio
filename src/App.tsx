import { Navbar, SidebarRail } from './components/NavbarAndRail';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { OperationsSection } from './components/OperationsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { CompetenciesAndProcess } from './components/CompetenciesAndProcess';
import { ContactAndFooter } from './components/ContactAndFooter';

export function App() {
  return (
    <div className="min-h-screen bg-[#F5F5F3] text-[#111111]">
      <SidebarRail />
      <Navbar />
      <main className="lg:pl-16 xl:pl-20">
        <Hero />
        <AboutSection />
        <OperationsSection />
        <ExperienceSection />
        <CompetenciesAndProcess />
        <ContactAndFooter />
      </main>
    </div>
  );
}

export default App;
