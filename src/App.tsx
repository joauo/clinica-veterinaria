/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { CLINIC_DATA, type ServiceItem } from './data';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BenefitsBar } from './components/BenefitsBar';
import { ServicesSection } from './components/ServicesSection';
import { EmergencySection } from './components/EmergencySection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { TeamSection } from './components/TeamSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { LocationSection } from './components/LocationSection';
import { FaqSection } from './components/FaqSection';
import { AppointmentBanner } from './components/AppointmentBanner';
import { PawWellFooter } from './components/PawWellFooter';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { LegalModal, ServiceDetailModal } from './components/PawWellModals';

export default function App() {
  const [activeNav, setActiveNav] = useState('inicio');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [legalMode, setLegalMode] = useState<'privacy' | 'terms' | null>(null);

  // Sincroniza SEO local (Title, Meta Description, Open Graph e Schema.org VeterinaryCare) a partir de src/data.ts
  useEffect(() => {
    document.title = CLINIC_DATA.seo.title;

    const updateMeta = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) el.content = content;
    };

    updateMeta('meta[name="description"]', CLINIC_DATA.seo.description);
    updateMeta('meta[property="og:title"]', CLINIC_DATA.seo.title);
    updateMeta('meta[property="og:description"]', CLINIC_DATA.seo.description);

    const schemaEl = document.getElementById('vet-clinic-schema');
    if (schemaEl) {
      schemaEl.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'VeterinaryCare',
        name: CLINIC_DATA.brand.fullName,
        description: CLINIC_DATA.seo.description,
        telephone: CLINIC_DATA.brand.phoneRaw,
        email: CLINIC_DATA.brand.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: CLINIC_DATA.brand.addressLine1,
          addressLocality: CLINIC_DATA.brand.city,
          addressRegion: CLINIC_DATA.brand.state,
          postalCode: CLINIC_DATA.brand.postalCode,
          addressCountry: 'BR',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: CLINIC_DATA.brand.coordinates.lat,
          longitude: CLINIC_DATA.brand.coordinates.lng,
        },
        openingHours: CLINIC_DATA.plantao24h ? 'Mo-Su 00:00-23:59' : 'Mo-Sa 08:00-20:00',
      });
    }
  }, []);

  useEffect(() => {
    const trackedIds = CLINIC_DATA.navLinks.map((item) => item.id);
    const handleScroll = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        setActiveNav('contato');
        return;
      }

      const marker = window.scrollY + 180;
      let current = 'inicio';
      for (const id of trackedIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) {
          current = id;
        }
      }
      setActiveNav(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = useCallback((id: string, href: string) => {
    setActiveNav(id);
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior: ScrollBehavior = prefersReduced ? 'auto' : 'smooth';

    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior, block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F7F3] text-[#17201D]">
      <Navbar activeNav={activeNav} onNavClick={handleNavClick} />

      <main>
        <HeroSection
          onViewServices={() => handleNavClick('servicos', '#servicos')}
        />

        <BenefitsBar />

        <ServicesSection
          onSelectService={(service) => setSelectedService(service)}
        />

        <EmergencySection />

        <WhyChooseSection />

        <TeamSection />

        <TestimonialsSection />

        <LocationSection />

        <FaqSection />

        <AppointmentBanner />
      </main>

      <PawWellFooter
        onNavClick={handleNavClick}
        onSelectService={(service) => setSelectedService(service)}
        onOpenLegal={(type) => setLegalMode(type)}
      />

      <FloatingWhatsApp />

      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
      />

      <LegalModal mode={legalMode} onClose={() => setLegalMode(null)} />
    </div>
  );
}
