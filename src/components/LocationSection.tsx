import { useEffect, useState } from 'react';
import { Clock, ExternalLink, MapPin, MessageCircle, Navigation } from 'lucide-react';
import { CLINIC_DATA, buildWhatsAppUrl } from '../data';
import { Reveal } from './Reveal';

export function LocationSection() {
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [showFallback, setShowFallback] = useState(false);

  const encodedQuery = encodeURIComponent(CLINIC_DATA.location.mapQuery);
  const embedUrl = `https://www.google.com/maps?q=${encodedQuery}&output=embed`;
  const openMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodedQuery}`;
  const whatsappHref = buildWhatsAppUrl(CLINIC_DATA.location.whatsappMessage);

  useEffect(() => {
    setIframeLoaded(false);
    setShowFallback(false);

    const timer = window.setTimeout(() => {
      setShowFallback(true);
    }, 4000);

    return () => window.clearTimeout(timer);
  }, [embedUrl]);

  const shouldRenderFallback = !iframeLoaded && showFallback;

  return (
    <section
      id="localizacao"
      className="border-t border-[#E7E8E3] bg-white py-12 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Informações de Endereço, Horário e 3 Botões */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <Reveal delayMs={0}>
                <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#B9684C]">
                  {CLINIC_DATA.location.eyebrow}
                </p>
              </Reveal>
              <Reveal delayMs={80}>
                <h2
                  className="mt-2 font-serif-editorial text-2xl font-bold tracking-tight text-[#123F35] sm:text-3xl"
                  style={{ textWrap: 'balance' }}
                >
                  {CLINIC_DATA.location.title}
                </h2>
              </Reveal>
              <Reveal delayMs={160}>
                <p className="mt-3 text-base leading-relaxed text-[#3D4742]">
                  {CLINIC_DATA.location.subtitle}
                </p>
              </Reveal>

              <Reveal delayMs={240}>
                <div className="mt-6 space-y-5 rounded-2xl border border-[#E7E8E3] bg-[#F8F7F3] p-6">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E7E8E3] bg-white text-[#073F2D]">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold tracking-wide uppercase text-[#B9684C]">
                        Endereço
                      </p>
                      <p className="mt-1 text-base font-semibold text-[#17201D]">
                        {CLINIC_DATA.location.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 border-t border-[#E7E8E3] pt-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E7E8E3] bg-white text-[#073F2D]">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold tracking-wide uppercase text-[#B9684C]">
                        Horário de funcionamento
                      </p>
                      <p className="mt-1 text-sm font-medium text-[#17201D] sm:text-base">
                        {CLINIC_DATA.brand.hoursClinic}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-[#073F2D] sm:text-base">
                        {CLINIC_DATA.brand.hoursEmergency}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* 3 botões: na mesma linha no desktop e empilhados 100% no mobile */}
            <Reveal delayMs={320}>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-nowrap">
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp-hover inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#073F2D] px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap hover:bg-[#123F35] sm:w-auto lg:flex-1"
                >
                  <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Como chegar</span>
                </a>

                <a
                  href={openMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp-hover inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-[#D4D8D1] bg-white px-4 py-2.5 text-sm font-semibold text-[#17201D] whitespace-nowrap hover:border-[#073F2D]/40 hover:text-[#073F2D] sm:w-auto lg:flex-1"
                >
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Abrir no Google Maps</span>
                </a>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp-hover inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-[#B9684C]/35 bg-[#B9684C]/10 px-4 py-2.5 text-sm font-semibold text-[#B9684C] whitespace-nowrap hover:bg-[#B9684C] hover:text-white sm:w-auto lg:flex-1"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Falar no WhatsApp</span>
                </a>
              </div>
            </Reveal>
          </div>

          {/* Mapa real do Google Maps à direita no desktop e abaixo no mobile */}
          <div className="lg:col-span-6">
            <div className="relative h-[280px] w-full overflow-hidden rounded-2xl border border-[#E7E8E3] bg-white shadow-sm lg:h-[380px]">
              <iframe
                title="Localização da clínica"
                src={embedUrl}
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                onLoad={() => setIframeLoaded(true)}
                className="block h-[280px] w-full border-0 lg:h-[380px]"
              />

              {shouldRenderFallback && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white/95 px-6 text-center backdrop-blur-xs">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E7E8E3] bg-[#F8F7F3] text-[#073F2D]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="text-sm font-medium text-[#3D4742]">
                    {CLINIC_DATA.location.address}
                  </p>
                  <a
                    href={openMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp-hover inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#073F2D] px-5 py-2 text-sm font-semibold text-white hover:bg-[#123F35]"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Abrir no Google Maps</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
