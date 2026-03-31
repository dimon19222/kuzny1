import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { HeroSection } from '@/sections/HeroSection';
import { PortfolioSection } from '@/sections/PortfolioSection';
import { ServicesSection } from '@/sections/ServicesSection';
import { AboutSection } from '@/sections/AboutSection';
import { ContactsSection } from '@/sections/ContactsSection';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <PortfolioSection />
        <AboutSection />
        <ContactsSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
