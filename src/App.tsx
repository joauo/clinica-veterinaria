/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { PAWWELL_CLINIC, type ServiceItem } from './data/pawwellData';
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

  useEffect(() => {
    const trackedIds = PAWWELL_CLINIC.navLinks.map((item) => item.id);
    const handleScroll = () => {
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

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = useCallback((id: string, href: string) => {
    setActiveNav(id);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8F7F3] text-[#17201D]">
        {/* 1. Header fixo */}
        <Navbar activeNav={activeNav} onNavClick={handleNavClick} />

        <main>
          {/* 2. Hero forte e emocional */}
          <HeroSection
            onViewServices={() => handleNavClick('servicos', '#servicos')}
          />

          {/* 3. Barra de diferenciais com 4 itens */}
          <BenefitsBar />

          {/* 4. Seção de Serviços completa (8 cards) */}
          <ServicesSection
            onSelectService={(service) => setSelectedService(service)}
          />

          {/* 5. Seção de destaque forte para Atendimento 24 horas / Emergência */}
          <EmergencySection />

          {/* 6. Sobre a clínica / Por que nos escolher */}
          <WhyChooseSection />

          {/* 7. Nossa Equipe (3 profissionais) */}
          <TeamSection />

          {/* 8. Depoimentos de tutores */}
          <TestimonialsSection />

          {/* 9. Localização completa em Belém/PA + Google Maps iframe */}
          <LocationSection />

          {/* 10. FAQ */}
          <FaqSection />

          {/* 11. CTA final forte antes do rodapé */}
          <AppointmentBanner />
        </main>

        {/* 12. Footer completo */}
        <PawWellFooter
          onNavClick={handleNavClick}
          onSelectService={(service) => setSelectedService(service)}
          onOpenLegal={(type) => setLegalMode(type)}
        />

        {/* Botão flutuante de WhatsApp */}
        <FloatingWhatsApp />

        <ServiceDetailModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
        />

        <LegalModal
          mode={legalMode}
          onClose={() => setLegalMode(null)}
        />
      </div>
    </MotionConfig>
  );
}
