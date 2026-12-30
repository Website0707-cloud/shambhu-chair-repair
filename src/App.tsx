import { useState } from 'react';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LocationSection } from './components/LocationSection';
import { MobileActionBar } from './components/MobileActionBar';
import {
  ServiceAreasHub,
  type AreaFilter,
} from './components/ServiceAreasHub';
import { ServicesSection } from './components/ServicesSection';

import { CorporateAmcPage } from './pages/CorporateAmcPage';

export default function App() {
  const [selectedArea, setSelectedArea] = useState<AreaFilter>('Ulhasnagar');

  if (typeof window !== 'undefined') {
    const normalizedPath = window.location.pathname.replace(/\/+$/, '') || '/';
    if (normalizedPath === '/corporate-amc') {
      return <CorporateAmcPage />;
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <ServiceAreasHub
          selectedArea={selectedArea}
          onSelectArea={setSelectedArea}
        />
        <LocationSection />
        <FaqSection />
      </main>
      <Footer />
      <MobileActionBar />
    </div>
  );
}
