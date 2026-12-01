/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { PAWWELL_DATA, type ServiceItem } from './data/pawwellData';
import { TopPromoBar } from './components/TopPromoBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { AppointmentBanner } from './components/AppointmentBanner';
import { PawWellFooter } from './components/PawWellFooter';
import {
  BookingModal,
  InfoDrawerModal,
  SearchModal,
  ServiceDetailModal,
  VideoTourModal,
} from './components/PawWellModals';

export default function App() {
  const [promoVisible, setPromoVisible] = useState(true);
  const [activeNav, setActiveNav] = useState('home');

  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingService, setBookingService] = useState<string | undefined>(undefined);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [videoOpen, setVideoOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [infoModalMode, setInfoModalMode] = useState<
    'team' | 'tips' | 'privacy' | 'terms' | null
  >(null);

  useEffect(() => {
    const trackedIds = ['home', 'services', 'about', 'contact'];
    const handleScroll = () => {
      const marker = window.scrollY + 180;
      let current = 'home';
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

    if (id === 'team') {
      setInfoModalMode('team');
      return;
    }
    if (id === 'tips') {
      setInfoModalMode('tips');
      return;
    }

    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const openBooking = useCallback((serviceTitle?: string) => {
    setBookingService(serviceTitle);
    setBookingOpen(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8F7F3] text-[#17201D]">
        <TopPromoBar
          visible={promoVisible}
          onDismiss={() => setPromoVisible(false)}
          onActionClick={() => openBooking()}
        />

        <Navbar
          activeNav={activeNav}
          onNavClick={handleNavClick}
          onBookAppointment={() => openBooking()}
          onOpenSearch={() => setSearchOpen(true)}
        />

        <main>
          <HeroSection
            onBookAppointment={() => openBooking()}
            onWatchVideo={() => setVideoOpen(true)}
          />

          <ServicesSection
            onSelectService={(service) => setSelectedService(service)}
            onViewAllServices={() => {
              const el = document.getElementById('services');
              el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              setSelectedService(PAWWELL_DATA.services.items[0]);
            }}
          />

          <WhyChooseSection onOurStoryClick={() => setInfoModalMode('team')} />

          <TestimonialsSection />

          <AppointmentBanner onBookAppointment={() => openBooking()} />
        </main>

        <PawWellFooter
          onNavClick={handleNavClick}
          onSelectService={(service) => setSelectedService(service)}
          onOpenLegal={(type) => setInfoModalMode(type)}
        />

        <BookingModal
          open={bookingOpen}
          initialService={bookingService}
          onClose={() => setBookingOpen(false)}
        />

        <ServiceDetailModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
          onBookService={(title) => openBooking(title)}
        />

        <VideoTourModal
          open={videoOpen}
          onClose={() => setVideoOpen(false)}
          onBookAppointment={() => openBooking()}
        />

        <SearchModal
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          onSelectService={(service) => setSelectedService(service)}
        />

        <InfoDrawerModal
          mode={infoModalMode}
          onClose={() => setInfoModalMode(null)}
          onBookAppointment={() => openBooking()}
        />
      </div>
    </MotionConfig>
  );
}
