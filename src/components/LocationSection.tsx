import { Clock, ExternalLink, MapPin, MessageCircle, Navigation } from 'lucide-react';
import { PAWWELL_CLINIC, buildWhatsAppUrl } from '../data/pawwellData';

export function LocationSection() {
  const whatsappHref = buildWhatsAppUrl(
    'Olá! Gostaria de confirmar o endereço e horários de atendimento na unidade de Belém.'
  );

  return (
    <section id="localizacao" className="border-t border-[#E7E8E3] bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Informações de Endereço, Horário e Botões */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#B9684C]">
                {PAWWELL_CLINIC.location.eyebrow}
              </p>
              <h2
                className="mt-2 font-serif-editorial text-2xl font-bold tracking-tight text-[#123F35] sm:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                {PAWWELL_CLINIC.location.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#6F7772] sm:text-base">
                {PAWWELL_CLINIC.location.subtitle}
              </p>

              <div className="mt-7 space-y-5 rounded-xl border border-[#E7E8E3] bg-[#F8F7F3] p-6">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#073F2D] border border-[#E7E8E3]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-wide uppercase text-[#B9684C]">
                      Endereço (fictício para demonstração)
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#17201D] sm:text-base">
                      {PAWWELL_CLINIC.brand.addressLine1}
                    </p>
                    <p className="text-sm text-[#4F5A55]">
                      {PAWWELL_CLINIC.brand.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-[#E7E8E3] pt-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#073F2D] border border-[#E7E8E3]">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-wide uppercase text-[#B9684C]">
                      Horário de funcionamento
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#17201D]">
                      {PAWWELL_CLINIC.brand.hoursClinic}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#073F2D]">
                      {PAWWELL_CLINIC.brand.hoursEmergency}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Três botões solicitados */}
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={PAWWELL_CLINIC.location.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#073F2D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#123F35]"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>Como chegar</span>
              </a>

              <a
                href={PAWWELL_CLINIC.location.openMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D4D8D1] bg-white px-5 py-2.5 text-sm font-semibold text-[#17201D] transition-colors hover:border-[#073F2D]/40 hover:text-[#073F2D]"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Abrir no Google Maps</span>
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#B9684C]/35 bg-[#B9684C]/10 px-5 py-2.5 text-sm font-semibold text-[#B9684C] transition-colors hover:bg-[#B9684C] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Falar no WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Mapa do Google Maps embutido via iframe */}
          <div className="lg:col-span-7">
            <div className="h-[360px] w-full overflow-hidden rounded-2xl border border-[#E7E8E3] bg-[#F8F7F3] shadow-sm sm:h-[420px] lg:h-full lg:min-h-[450px]">
              <iframe
                title="Localização da PawWell Clínica Veterinária em Belém/PA"
                src={PAWWELL_CLINIC.location.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
