import {useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {AdminPortalModal} from './components/AdminPortalModal';
import {ContactInquirySection} from './components/ContactInquirySection';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {IndustriesSection} from './components/IndustriesSection';
import {Navbar} from './components/Navbar';
import {PortfolioSection} from './components/PortfolioSection';
import {ServicesSection} from './components/ServicesSection';
import {WhyChooseSection} from './components/WhyChooseSection';
import {SERVICE_CATEGORIES, type PortfolioProject} from './config/agencyConfig';

export default function App() {
  const [activeServiceCategory, setActiveServiceCategory] = useState<string>(
    SERVICE_CATEGORIES[0]?.id ?? 'product-advertising',
  );
  const [preselectedService, setPreselectedService] = useState<string>('');
  const [preselectedNote, setPreselectedNote] = useState<string>('');
  const [contactFocusTrigger, setContactFocusTrigger] = useState<number>(0);
  const [adminPortalOpen, setAdminPortalOpen] = useState(false);

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const handleStartProject = () => {
    scrollToId('contact');
    setContactFocusTrigger((n) => n + 1);
  };

  const handleInquireService = (serviceLabel: string) => {
    setPreselectedService(serviceLabel);
    handleStartProject();
  };

  const handleSelectIndustry = (industryName: string) => {
    setPreselectedService('Industry-Specific Advertising');
    setPreselectedNote(`Industry focus: ${industryName}. Looking for creative advertising concepts tailored to this sector.`);
    handleStartProject();
  };

  const handleCommissionConcept = (project: PortfolioProject) => {
    setPreselectedService(project.category);
    setPreselectedNote(
      `Interested in a concept inspired by "${project.title}" (${project.format}).`,
    );
    handleStartProject();
  };

  return (
    <div className="min-h-screen bg-[#05070D] text-[#F8FAFC]">
      <Navbar onStartProject={handleStartProject} />

      <main>
        <HeroSection
          onExploreWork={() => scrollToId('portfolio')}
          onStartProject={handleStartProject}
        />

        <AboutSection onStartProject={handleStartProject} />

        <ServicesSection
          activeCategoryId={activeServiceCategory}
          onSelectCategory={setActiveServiceCategory}
          onInquireService={handleInquireService}
        />

        <IndustriesSection onSelectIndustry={handleSelectIndustry} />

        <PortfolioSection onCommissionConcept={handleCommissionConcept} />

        <WhyChooseSection />

        <ContactInquirySection
          preselectedService={preselectedService}
          preselectedProjectNote={preselectedNote}
          focusTrigger={contactFocusTrigger}
        />
      </main>

      <Footer
        onSelectServiceCategory={setActiveServiceCategory}
        onOpenAdminPortal={() => setAdminPortalOpen(true)}
      />

      <AdminPortalModal open={adminPortalOpen} onClose={() => setAdminPortalOpen(false)} />
    </div>
  );
}
