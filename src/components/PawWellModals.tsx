import { useState, useEffect, type FormEvent } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  PawPrint,
  Play,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { PAWWELL_DATA, type ServiceItem } from '../data/pawwellData';

interface ModalWrapperProps {
  open: boolean;
  onClose: () => void;
  titleId: string;
  children: React.ReactNode;
  maxWidthClass?: string;
}

function ModalWrapper({
  open,
  onClose,
  titleId,
  children,
  maxWidthClass = 'max-w-lg',
}: ModalWrapperProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#17201D]/60 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative max-h-[90vh] w-full overflow-y-auto rounded-2xl border border-[#E7E8E3] bg-white p-6 shadow-2xl sm:p-7 ${maxWidthClass}`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E7E8E3] text-[#6F7772] transition-colors hover:border-[#073F2D] hover:text-[#073F2D]"
        >
          <X className="h-4 w-4" />
        </button>
        {children}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 1. Appointment Booking Modal                                               */
/* -------------------------------------------------------------------------- */
interface BookingModalProps {
  open: boolean;
  initialService?: string;
  onClose: () => void;
}

export function BookingModal({ open, initialService, onClose }: BookingModalProps) {
  const [petType, setPetType] = useState<'Dog' | 'Cat'>('Dog');
  const [petName, setPetName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(
    initialService || PAWWELL_DATA.services.items[0].title
  );
  const [date, setDate] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialService) setService(initialService);
  }, [initialService]);

  useEffect(() => {
    if (!open) {
      setSubmitted(false);
      setError('');
    }
  }, [open]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!ownerName.trim() || !phone.trim() || !petName.trim()) {
      setError('Please fill in your name, phone number, and your pet’s name.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <ModalWrapper open={open} onClose={onClose} titleId="booking-modal-title">
      {submitted ? (
        <div className="py-4 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EFF2EC] text-[#073F2D]">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </span>
          <h3
            id="booking-modal-title"
            className="mt-4 font-serif-editorial text-2xl font-bold text-[#123F35]"
          >
            Appointment Request Received
          </h3>
          <p className="mt-2 text-sm text-[#6F7772]">
            Thank you, {ownerName}. Our front desk will call {phone} shortly to confirm{' '}
            <span className="font-semibold text-[#17201D]">{petName}</span>’s{' '}
            <span className="font-semibold text-[#17201D]">{service}</span> visit.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-full bg-[#073F2D] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#123F35]"
          >
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="pr-8">
            <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#B9684C]">
              PAWWELL VETERINARY CARE
            </p>
            <h3
              id="booking-modal-title"
              className="mt-1 font-serif-editorial text-2xl font-bold text-[#123F35]"
            >
              Book Your Pet’s Visit
            </h3>
          </div>

          <div className="flex gap-2 rounded-lg bg-[#F8F7F3] p-1">
            {(['Dog', 'Cat'] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setPetType(type)}
                className={`flex-1 rounded-md py-2 text-xs font-semibold transition-colors ${
                  petType === type
                    ? 'bg-white text-[#073F2D] shadow-2xs'
                    : 'text-[#6F7772] hover:text-[#17201D]'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="pw-owner" className="block text-xs font-semibold text-[#17201D]">
                Your Name
              </label>
              <input
                id="pw-owner"
                type="text"
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                placeholder="e.g. Sneha Kapoor"
                className="mt-1 h-10 w-full rounded-lg border border-[#E7E8E3] px-3 text-sm focus:border-[#073F2D] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="pw-phone" className="block text-xs font-semibold text-[#17201D]">
                Phone Number
              </label>
              <input
                id="pw-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="mt-1 h-10 w-full rounded-lg border border-[#E7E8E3] px-3 text-sm focus:border-[#073F2D] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="pw-pet" className="block text-xs font-semibold text-[#17201D]">
                Pet’s Name
              </label>
              <input
                id="pw-pet"
                type="text"
                value={petName}
                onChange={(e) => setPetName(e.target.value)}
                placeholder="e.g. Milo"
                className="mt-1 h-10 w-full rounded-lg border border-[#E7E8E3] px-3 text-sm focus:border-[#073F2D] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="pw-date" className="block text-xs font-semibold text-[#17201D]">
                Preferred Date
              </label>
              <input
                id="pw-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1 h-10 w-full rounded-lg border border-[#E7E8E3] px-3 text-sm focus:border-[#073F2D] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="pw-service" className="block text-xs font-semibold text-[#17201D]">
              Service Needed
            </label>
            <select
              id="pw-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="mt-1 h-10 w-full rounded-lg border border-[#E7E8E3] bg-white px-3 text-sm focus:border-[#073F2D] focus:outline-none"
            >
              {PAWWELL_DATA.services.items.map((s) => (
                <option key={s.id} value={s.title}>
                  {s.title}
                </option>
              ))}
            </select>
          </div>

          {error && <p className="text-xs font-medium text-[#B9684C]">{error}</p>}

          <button
            type="submit"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#073F2D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#123F35]"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            <span>Confirm Appointment Request</span>
          </button>
        </form>
      )}
    </ModalWrapper>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Service Detail Modal                                                    */
/* -------------------------------------------------------------------------- */
interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onBookService: (serviceTitle: string) => void;
}

export function ServiceDetailModal({
  service,
  onClose,
  onBookService,
}: ServiceDetailModalProps) {
  return (
    <ModalWrapper open={Boolean(service)} onClose={onClose} titleId="service-modal-title">
      {service && (
        <div>
          <div className="overflow-hidden rounded-xl border border-[#E7E8E3]">
            <img
              src={service.image}
              alt={service.imageAlt}
              referrerPolicy="no-referrer"
              className="h-48 w-full object-cover"
            />
          </div>
          <p className="mt-4 text-[11px] font-bold tracking-[0.18em] uppercase text-[#B9684C]">
            PAWWELL SERVICE
          </p>
          <h3
            id="service-modal-title"
            className="mt-1 font-serif-editorial text-2xl font-bold text-[#123F35]"
          >
            {service.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#4F5A55]">
            {service.details}
          </p>

          <div className="mt-4 space-y-2 rounded-xl bg-[#F8F7F3] p-4 text-xs text-[#4F5A55]">
            <p className="flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 text-[#073F2D]" aria-hidden="true" />
              <span>
                <strong className="text-[#17201D]">Typical duration:</strong> {service.duration}
              </span>
            </p>
            <p className="flex items-start gap-2">
              <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B9684C]" aria-hidden="true" />
              <span>
                <strong className="text-[#17201D]">Visit tip:</strong> {service.prepNote}
              </span>
            </p>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={() => {
                const title = service.title;
                onClose();
                onBookService(title);
              }}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#073F2D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#123F35]"
            >
              <span>Book This Service</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </ModalWrapper>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Clinic Video Tour Modal                                                 */
/* -------------------------------------------------------------------------- */
interface VideoTourModalProps {
  open: boolean;
  onClose: () => void;
  onBookAppointment: () => void;
}

export function VideoTourModal({
  open,
  onClose,
  onBookAppointment,
}: VideoTourModalProps) {
  return (
    <ModalWrapper
      open={open}
      onClose={onClose}
      titleId="video-modal-title"
      maxWidthClass="max-w-2xl"
    >
      <div className="pr-8">
        <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#B9684C]">
          INSIDE PAWWELL
        </p>
        <h3
          id="video-modal-title"
          className="mt-1 font-serif-editorial text-2xl font-bold text-[#123F35]"
        >
          A Calm, Modern Clinic Built Around Pets
        </h3>
      </div>

      <div className="relative mt-4 overflow-hidden rounded-xl border border-[#E7E8E3] bg-[#123F35]">
        <img
          src={PAWWELL_DATA.whyChoose.image}
          alt={PAWWELL_DATA.whyChoose.imageAlt}
          referrerPolicy="no-referrer"
          className="h-64 w-full object-cover opacity-85 sm:h-72"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#073F2D]/45 p-6 text-center text-white">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#073F2D] shadow-lg">
            <Play className="h-6 w-6 fill-current ml-0.5" aria-hidden="true" />
          </span>
          <p className="mt-3 text-sm font-semibold">
            Clinic Walkthrough · Reception, Fear-Free Exam Rooms & Lab
          </p>
          <p className="mt-1 max-w-md text-xs text-white/85">
            Separate dog and cat waiting zones, gentle lighting, and in-house diagnostics for stress-free visits.
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-[#6F7772]">
          {PAWWELL_DATA.brand.addressLine1} {PAWWELL_DATA.brand.addressLine2}
        </span>
        <button
          type="button"
          onClick={() => {
            onClose();
            onBookAppointment();
          }}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#073F2D] px-5 py-2 text-xs font-semibold text-white hover:bg-[#123F35]"
        >
          <span>Schedule a Visit</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </ModalWrapper>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Search Modal                                                            */
/* -------------------------------------------------------------------------- */
interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectService: (service: ServiceItem) => void;
}

export function SearchModal({ open, onClose, onSelectService }: SearchModalProps) {
  const [query, setQuery] = useState('');

  const normalized = query.trim().toLowerCase();
  const filteredServices = PAWWELL_DATA.services.items.filter(
    (s) =>
      s.title.toLowerCase().includes(normalized) ||
      s.description.toLowerCase().includes(normalized)
  );
  const filteredTips = PAWWELL_DATA.petCareTips.filter(
    (t) =>
      t.title.toLowerCase().includes(normalized) ||
      t.summary.toLowerCase().includes(normalized)
  );

  return (
    <ModalWrapper open={open} onClose={onClose} titleId="search-modal-title">
      <div className="pr-8">
        <h3
          id="search-modal-title"
          className="font-serif-editorial text-xl font-bold text-[#123F35]"
        >
          Search Services & Pet Care Tips
        </h3>
      </div>

      <div className="relative mt-4">
        <Search
          className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6F7772]"
          aria-hidden="true"
        />
        <input
          type="search"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search vaccinations, dental, grooming..."
          className="h-11 w-full rounded-xl border border-[#E7E8E3] bg-[#F8F7F3] pr-4 pl-10 text-sm focus:border-[#073F2D] focus:bg-white focus:outline-none"
        />
      </div>

      <div className="mt-5 space-y-4">
        <div>
          <p className="text-[11px] font-bold tracking-wider uppercase text-[#B9684C]">
            Services ({filteredServices.length})
          </p>
          <div className="mt-2 space-y-1.5">
            {filteredServices.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => {
                  onClose();
                  onSelectService(service);
                }}
                className="flex w-full items-center justify-between rounded-lg border border-[#E7E8E3] px-3.5 py-2.5 text-left transition-colors hover:border-[#073F2D]/40 hover:bg-[#F8F7F3]"
              >
                <div>
                  <p className="text-sm font-semibold text-[#17201D]">{service.title}</p>
                  <p className="text-xs text-[#6F7772]">{service.description}</p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#073F2D]" aria-hidden="true" />
              </button>
            ))}
            {filteredServices.length === 0 && (
              <p className="text-xs text-[#6F7772]">No matching services found.</p>
            )}
          </div>
        </div>

        <div>
          <p className="text-[11px] font-bold tracking-wider uppercase text-[#B9684C]">
            Pet Care Tips ({filteredTips.length})
          </p>
          <div className="mt-2 space-y-1.5">
            {filteredTips.map((tip) => (
              <div
                key={tip.id}
                className="rounded-lg border border-[#E7E8E3] bg-[#F8F7F3]/70 px-3.5 py-2.5"
              >
                <p className="text-sm font-semibold text-[#17201D]">{tip.title}</p>
                <p className="mt-0.5 text-xs text-[#6F7772]">{tip.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ModalWrapper>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Team & Pet Care Tips Modal                                              */
/* -------------------------------------------------------------------------- */
interface InfoDrawerModalProps {
  mode: 'team' | 'tips' | 'privacy' | 'terms' | null;
  onClose: () => void;
  onBookAppointment: () => void;
}

export function InfoDrawerModal({
  mode,
  onClose,
  onBookAppointment,
}: InfoDrawerModalProps) {
  return (
    <ModalWrapper open={Boolean(mode)} onClose={onClose} titleId="info-modal-title">
      {mode === 'team' && (
        <div>
          <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#B9684C]">
            OUR VETERINARY TEAM
          </p>
          <h3
            id="info-modal-title"
            className="mt-1 font-serif-editorial text-2xl font-bold text-[#123F35]"
          >
            Compassionate Doctors Dedicated to Your Pets
          </h3>
          <div className="mt-5 space-y-3">
            {PAWWELL_DATA.teamMembers.map((member) => (
              <div
                key={member.name}
                className="flex items-start gap-3 rounded-xl border border-[#E7E8E3] bg-[#F8F7F3] p-4"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#073F2D] border border-[#E7E8E3]">
                  <PawPrint className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-[#17201D]">{member.name}</p>
                  <p className="text-xs text-[#4F5A55]">{member.role}</p>
                  <p className="mt-1 text-[11px] font-medium text-[#B9684C]">
                    {member.experience}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookAppointment();
            }}
            className="mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#073F2D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#123F35]"
          >
            <span>Book with Our Team</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {mode === 'tips' && (
        <div>
          <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#B9684C]">
            PET CARE TIPS
          </p>
          <h3
            id="info-modal-title"
            className="mt-1 font-serif-editorial text-2xl font-bold text-[#123F35]"
          >
            Practical Guides for Pet Parents
          </h3>
          <div className="mt-5 space-y-3">
            {PAWWELL_DATA.petCareTips.map((tip) => (
              <div
                key={tip.id}
                className="rounded-xl border border-[#E7E8E3] bg-[#F8F7F3] p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-bold text-[#17201D]">{tip.title}</p>
                  <span className="text-[11px] font-medium text-[#B9684C] shrink-0">
                    {tip.readTime}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6F7772]">
                  {tip.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {mode === 'privacy' && (
        <div>
          <h3
            id="info-modal-title"
            className="font-serif-editorial text-2xl font-bold text-[#123F35]"
          >
            Privacy Policy
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#4F5A55]">
            PawWell Veterinary Care respects your privacy. Contact details shared when booking appointments are used solely to schedule visits, send medical reminders, and coordinate pet care with our clinical team.
          </p>
        </div>
      )}

      {mode === 'terms' && (
        <div>
          <h3
            id="info-modal-title"
            className="font-serif-editorial text-2xl font-bold text-[#123F35]"
          >
            Terms of Service
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#4F5A55]">
            Website information is intended for general educational guidance and appointment scheduling. For urgent medical emergencies, please call {PAWWELL_DATA.brand.phoneDisplay} directly.
          </p>
        </div>
      )}
    </ModalWrapper>
  );
}
