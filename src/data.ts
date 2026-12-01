export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: 'stethoscope' | 'syringe' | 'cross' | 'tooth' | 'flask' | 'scissors';
  details: string;
  highlightNote: string;
  whatsappMessage: string;
}

export interface TrustStatItem {
  id: string;
  target: number;
  prefix?: string;
  suffix?: string;
  label: string;
  only24h?: boolean;
}

export interface DifferentialItem {
  id: string;
  title: string;
  subtitle: string;
  icon: 'clock' | 'stethoscope' | 'microscope' | 'shield';
  only24h?: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  crmv: string;
  specialty: string;
  bio: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  petInfo: string;
  avatar: string;
  rating: number;
}

export interface FaqItem {
  question: string;
  answer: string;
  only24h?: boolean;
}

// ============================================================================
// CONFIGURAÇÃO CENTRAL DA CLÍNICA
// Altere os dados abaixo para personalizar este site para qualquer clínica.
// ============================================================================

const PLANTAO_24H = true;

const CLINIC_NAME = 'PawWell';
const CLINIC_FULL_NAME = 'PawWell Clínica Veterinária';
const CITY = 'Belém';
const STATE = 'PA';
const NEIGHBORHOOD = 'Nazaré';
const STREET_ADDRESS = 'Av. Governador José Malcher, 1480';
const POSTAL_CODE = '66060-230';
const WHATSAPP_NUMBER = '5591984001234';
const PHONE_RAW = '+5591984001234';
const PHONE_DISPLAY = '(91) 98400-1234';
const FULL_ADDRESS_QUERY = `${STREET_ADDRESS}, ${NEIGHBORHOOD}, ${CITY} - ${STATE}, ${POSTAL_CODE}`;

export function buildWhatsAppUrl(message: string): string {
  const cleanDigits = WHATSAPP_NUMBER.replace(/\D/g, '');
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}

export function buildTelUrl(phone: string = PHONE_RAW): string {
  const cleanPhone = phone.replace(/[^\d+]/g, '');
  return `tel:${cleanPhone}`;
}

export const CLINIC_DATA = {
  // Controle principal de atendimento 24 horas:
  // Defina como `false` para ocultar a seção de emergência 24h e remover menções a "24h" do topo.
  plantao24h: PLANTAO_24H,

  brand: {
    name: CLINIC_NAME,
    fullName: CLINIC_FULL_NAME,
    subtitle: 'CLÍNICA VETERINÁRIA',
    city: CITY,
    state: STATE,
    tagline:
      'Cuidando com amor, ciência e respeito em cada fase da vida do seu pet.',
    phoneDisplay: PHONE_DISPLAY,
    phoneRaw: PHONE_RAW,
    phoneHref: buildTelUrl(PHONE_RAW),
    whatsappNumber: WHATSAPP_NUMBER,
    whatsappDisplay: PHONE_DISPLAY,
    whatsappDefaultMessage: `Olá! Gostaria de falar com a equipe da ${CLINIC_FULL_NAME} para agendar um atendimento.`,
    email: 'contato@pawwellvet.com.br',
    emailHref: 'mailto:contato@pawwellvet.com.br',
    addressLine1: STREET_ADDRESS,
    addressLine2: `${NEIGHBORHOOD}, ${CITY} – ${STATE} · CEP ${POSTAL_CODE}`,
    fullAddress: FULL_ADDRESS_QUERY,
    postalCode: POSTAL_CODE,
    hoursClinic: 'Consultas e estética: Seg a Sáb, 08h às 20h',
    hoursEmergency: PLANTAO_24H
      ? 'Emergência e Internação: Aberto 24 horas'
      : 'Atendimento programado com hora marcada',
    coordinates: {
      lat: -1.452184,
      lng: -48.485732,
    },
  },

  seo: {
    title: PLANTAO_24H
      ? `${CLINIC_FULL_NAME} — Veterinário 24h em ${CITY}/${STATE}`
      : `${CLINIC_FULL_NAME} — Atendimento Veterinário em ${CITY}/${STATE}`,
    description: PLANTAO_24H
      ? `Veterinário 24h em ${CITY}/${STATE}. Consultas, vacinação, cirurgias, odontologia, exames laboratoriais e banho e tosa. Agende pelo WhatsApp.`
      : `Clínica veterinária em ${CITY}/${STATE}. Consultas, vacinação, cirurgias, odontologia, exames laboratoriais e banho e tosa. Agende pelo WhatsApp.`,
    ogImage: '/src/assets/images/hero_pawwell_vet_1796134846445.jpg',
  },

  navLinks: [
    { id: 'inicio', label: 'Início', href: '#inicio' },
    { id: 'servicos', label: 'Serviços', href: '#servicos' },
    { id: 'sobre', label: 'Sobre', href: '#sobre' },
    { id: 'equipe', label: 'Equipe', href: '#equipe' },
    { id: 'depoimentos', label: 'Depoimentos', href: '#depoimentos' },
    { id: 'localizacao', label: 'Localização', href: '#localizacao' },
    { id: 'contato', label: 'Contato', href: '#contato' },
  ],

  hero: {
    eyebrow: PLANTAO_24H
      ? `PLANTÃO VETERINÁRIO 24H EM ${CITY.toUpperCase()} – ${STATE}`
      : `CLÍNICA VETERINÁRIA EM ${CITY.toUpperCase()} – ${STATE}`,
    headline: PLANTAO_24H
      ? `Veterinário 24h em ${CITY}.`
      : `Veterinário em ${CITY}.`,
    headlineAccent: PLANTAO_24H
      ? 'Seu pet atendido agora.'
      : 'Cuidado completo para o seu pet.',
    description:
      'Atendimento médico humanizado, diagnóstico ágil no local e equipe dedicada para cuidar de cães e gatos com segurança e carinho.',
    primaryCta: 'Falar no WhatsApp agora',
    secondaryCta: 'Ver Serviços',
    image: '/src/assets/images/hero_pawwell_vet_1796134846445.jpg',
    imageAlt:
      'Médica veterinária sorrindo e abraçando um cão Golden Retriever e um gato em atendimento',
  },

  trustBar: {
    stats: [
      {
        id: 'pets',
        target: 5000,
        prefix: '+',
        suffix: '',
        label: 'pets atendidos',
      },
      {
        id: 'anos',
        target: 10,
        prefix: '+',
        suffix: ' anos',
        label: 'de experiência',
      },
      {
        id: 'plantao',
        target: 24,
        prefix: '',
        suffix: 'h',
        label: 'de plantão',
        only24h: true,
      },
    ] as TrustStatItem[],

    differentials: [
      {
        id: 'plantao-24h',
        title: 'Atendimento 24h',
        subtitle: 'Plantão presencial contínuo para urgências e emergências.',
        icon: 'clock',
        only24h: true,
      },
      {
        id: 'atendimento-agil',
        title: 'Atendimento sem demora',
        subtitle: 'Agendamento rápido pelo WhatsApp com hora marcada.',
        icon: 'clock',
        only24h: false,
      },
      {
        id: 'equipe',
        title: 'Equipe especializada',
        subtitle: 'Veterinários experientes e apaixonados pelo bem-estar animal.',
        icon: 'stethoscope',
      },
      {
        id: 'diagnostico',
        title: 'Diagnóstico avançado',
        subtitle: 'Exames laboratoriais e de imagem com resultados ágeis no local.',
        icon: 'microscope',
      },
      {
        id: 'ambiente',
        title: 'Ambiente seguro',
        subtitle: 'Alas tranquilas e separadas para cães e gatos sem estresse.',
        icon: 'shield',
      },
    ] as DifferentialItem[],
  },

  services: {
    eyebrow: 'NOSSOS SERVIÇOS',
    title: 'Estrutura Completa para Cada Fase do Seu Pet',
    subtitle:
      'Da consulta preventiva ao acompanhamento clínico completo, reunimos especialidades e exames em um só lugar.',
    items: [
      {
        id: 'consultas-gerais',
        title: 'Consultas gerais',
        description:
          'Avaliação clínica minuciosa, check-ups preventivos e orientação nutricional.',
        image: '/src/assets/images/service_checkups_1796134847434.jpg',
        imageAlt: 'Veterinária examinando um cão Golden Retriever em consulta de rotina',
        icon: 'stethoscope',
        highlightNote: 'Atendimento com hora marcada ou encaixe prioritário',
        details:
          'Exame físico completo, auscultação cardíaca e pulmonar, avaliação dermatológica e orientações personalizadas para filhotes, adultos e pets idosos.',
        whatsappMessage:
          'Olá! Gostaria de agendar uma Consulta Geral para o meu pet.',
      },
      {
        id: 'vacinacao',
        title: 'Vacinação',
        description:
          'Protocolos vacinais atualizados e seguros para cães e gatos de todas as idades.',
        image: '/src/assets/images/service_vaccinations_1796134846773.jpg',
        imageAlt: 'Gato calmo recebendo vacinação de rotina com veterinária',
        icon: 'syringe',
        highlightNote: 'Vacinas importadas com controle rigoroso de temperatura',
        details:
          'Imunização individualizada conforme idade e estilo de vida do animal, com carteira atualizada e lembretes de reforço pelo WhatsApp.',
        whatsappMessage:
          'Olá! Quero informações e agendamento de Vacinação para o meu pet.',
      },
      {
        id: 'cirurgias',
        title: 'Cirurgias',
        description:
          'Centro cirúrgico equipado com anestesia inalatória e monitoração contínua.',
        image: '/src/assets/images/service_surgery_1796134847922.jpg',
        imageAlt: 'Equipe cirúrgica veterinária em procedimento monitorado',
        icon: 'cross',
        highlightNote: 'Pré-operatório completo e pós-cirúrgico assistido',
        details:
          'Procedimentos eletivos e especializados em ambiente estéril, com anestesista dedicado e acompanhamento próximo na recuperação.',
        whatsappMessage:
          'Olá! Gostaria de conversar sobre avaliação para Cirurgia veterinária.',
      },
      {
        id: 'odontologia',
        title: 'Odontologia veterinária',
        description:
          'Limpeza periodontal, profilaxia e cuidados completos para a saúde bucal.',
        image: '/src/assets/images/service_dental_1796134847917.jpg',
        imageAlt: 'Cão Golden Retriever em avaliação odontológica veterinária',
        icon: 'tooth',
        highlightNote: 'Previne dor, mau hálito e infecções secundárias',
        details:
          'Remoção de tártaro com ultrassom odontológico, polimento dental e avaliação gengival para garantir conforto ao se alimentar.',
        whatsappMessage:
          'Olá! Gostaria de agendar uma avaliação de Odontologia Veterinária.',
      },
      {
        id: 'exames-laboratorio',
        title: 'Exames e laboratório',
        description:
          'Hemograma, bioquímico, ultrassom e raio-X digital no mesmo local.',
        image: '/src/assets/images/service_diagnostics_1796134848587.jpg',
        imageAlt: 'Veterinária analisando exames de um cão em laboratório interno',
        icon: 'flask',
        highlightNote: 'Diagnóstico ágil para iniciar o tratamento sem espera',
        details:
          'Laboratório clínico próprio e exames de imagem de alta definição integrados diretamente ao prontuário do veterinário.',
        whatsappMessage:
          'Olá! Preciso agendar Exames e Laboratório para o meu pet.',
      },
      {
        id: 'banho-tosa',
        title: 'Banho e tosa',
        description:
          'Estética animal gentil com produtos hipoalergênicos e supervisão veterinária.',
        image: '/src/assets/images/service_grooming_1796134848962.jpg',
        imageAlt: 'Cãozinho peludo recebendo cuidados de banho e tosa',
        icon: 'scissors',
        highlightNote: 'Banho relaxante, corte de unhas e higiene auricular',
        details:
          'Ambiente climatizado e tranquilo, com profissionais pacientes e cosméticos suaves que respeitam peles sensíveis.',
        whatsappMessage:
          'Olá! Gostaria de agendar um horário de Banho e Tosa.',
      },
    ] as ServiceItem[],
  },

  emergencyBanner: {
    badge: 'PLANTÃO PRESENCIAL 24 HORAS',
    headline: 'Seu pet precisa de atendimento urgente agora?',
    description: `Em situações como ingestão de substâncias tóxicas, falta de ar, febre alta, convulsões ou acidentes, cada minuto importa. Nossa equipe de emergência está de portas abertas 24 horas por dia em ${CITY}.`,
    bullets: [
      'Triagem imediata na recepção sem burocracia',
      'Oxigenoterapia, exames rápidos e centro cirúrgico de prontidão',
      'Avise pelo WhatsApp que você está a caminho para prepararmos a sala',
    ],
    ctaLabel: 'Chamar Plantão 24h no WhatsApp',
    secondaryPhoneLabel: `Ligar agora: ${PHONE_DISPLAY}`,
    image: '/src/assets/images/service_emergency_24h_1796135561584.jpg',
    imageAlt: 'Veterinária atendendo um cão em sala de pronto-atendimento',
    whatsappMessage:
      'URGENTE: Estou com um pet precisando de atendimento de emergência agora. Como devo proceder?',
  },

  about: {
    eyebrow: `SOBRE A ${CLINIC_NAME.toUpperCase()}`,
    titleLine1: 'Mais do que uma',
    titleLine2: 'Clínica Veterinária',
    description: `Na ${CLINIC_FULL_NAME}, unimos medicina baseada em evidências, equipamentos modernos e atendimento profundamente humano. Cada cão e gato é tratado pelo nome, com paciência, zero pressa e respeito absoluto ao vínculo entre vocês.`,
    ctaLabel: 'Conversar com a equipe no WhatsApp',
    whatsappMessage: `Olá! Gostaria de conhecer mais sobre a estrutura da ${CLINIC_FULL_NAME}.`,
    image: '/src/assets/images/clinic_reception_dog_1796134849814.jpg',
    imageAlt:
      'Recepção moderna e acolhedora da clínica veterinária com iluminação natural e um Golden Retriever tranquilo',
    pillars: [
      {
        title: 'Atendimento acolhedor e sem pressa',
        subtitle: 'Manejo gentil para reduzir o medo e o estresse na consulta.',
        icon: 'heart' as const,
      },
      {
        title: `Estrutura completa em ${CITY}`,
        subtitle: 'Consultórios, laboratório, imagem e centro cirúrgico integrados.',
        icon: 'building' as const,
      },
      {
        title: 'Comunicação clara com o tutor',
        subtitle: 'Explicamos cada diagnóstico, exame e orçamento com transparência.',
        icon: 'shield' as const,
      },
      {
        title: 'Foco em medicina preventiva',
        subtitle: 'Check-ups periódicos que garantem longevidade e bem-estar.',
        icon: 'paw' as const,
      },
      {
        title: 'Confiança construída na prática',
        subtitle: 'Milhares de tutores acompanhados em todas as fases do pet.',
        icon: 'users' as const,
      },
    ],
  },

  team: {
    eyebrow: 'NOSSA EQUIPE',
    title: 'Veterinários Dedicados que Cuidam Como se Fossem Seus',
    subtitle:
      'Profissionais em constante atualização, unidos pelo respeito à vida animal e pela escuta atenta aos tutores.',
    members: [
      {
        id: 'camila',
        name: 'Dra. Camila Vasconcelos',
        crmv: `CRMV-${STATE} 00001`,
        specialty: 'Clínica Geral e Medicina Preventiva',
        bio: 'Mais de 10 anos dedicados ao acompanhamento clínico de cães e gatos, check-ups geriátricos e planos preventivos individualizados.',
      },
      {
        id: 'rafael',
        name: 'Dr. Rafael Monteiro',
        crmv: `CRMV-${STATE} 00002`,
        specialty: PLANTAO_24H
          ? 'Cirurgia Geral e Emergência 24h'
          : 'Cirurgia Geral e Anestesiologia',
        bio: 'Responsável pelo centro cirúrgico e protocolos intensivos, unindo precisão técnica e recuperação humanizada.',
      },
      {
        id: 'beatriz',
        name: 'Dra. Beatriz Almeida',
        crmv: `CRMV-${STATE} 00003`,
        specialty: 'Medicina Felina e Diagnóstico por Imagem',
        bio: 'Especialista em atendimento amigável para gatos (Cat Friendly) e ultrassonografia abdominal de alta precisão.',
      },
    ] as TeamMember[],
  },

  testimonials: {
    eyebrow: 'O QUE DIZEM OS TUTORES',
    titleLines: ['Pets Reais.', 'Famílias', 'Tranquilas.'],
    items: [
      {
        id: 'fernanda',
        quote:
          '“Cheguei desesperada com meu Golden e fui atendida na mesma hora. A equipe cuidou do meu cachorro com extrema dedicação e me manteve informada pelo WhatsApp.”',
        name: 'Fernanda Costa',
        petInfo: 'Tutora do Thor (Golden Retriever)',
        avatar: '/src/assets/images/avatar_sneha_kapoor_1796134850120.jpg',
        rating: 5,
      },
      {
        id: 'marcelo',
        quote:
          '“Minha gata sempre ficava muito assustada em outras clínicas, mas na PawWell a sala separada e o cuidado da Dra. Beatriz fizeram toda a diferença.”',
        name: 'Marcelo Tavares',
        petInfo: 'Tutor da Lua (SRD)',
        avatar: '/src/assets/images/avatar_rohit_sharma_1796134850843.jpg',
        rating: 5,
      },
      {
        id: 'juliana',
        quote:
          '“Clínica impecável, limpa e muito transparente nos valores. Fazemos todas as vacinas, exames e o banho e tosa lá com total confiança.”',
        name: 'Juliana Ribeiro',
        petInfo: 'Tutora do Pipoca (Shih-tzu)',
        avatar: '/src/assets/images/avatar_neha_verma_1796134850379.jpg',
        rating: 5,
      },
    ] as TestimonialItem[],
  },

  location: {
    eyebrow: 'ONDE ESTAMOS',
    title: `Fácil Acesso no Coração de ${CITY}/${STATE}`,
    subtitle:
      'Estacionamento na porta para embarque e desembarque confortável do seu pet, com acesso rápido pelas principais vias.',
    address: `${STREET_ADDRESS} – ${NEIGHBORHOOD}, ${CITY} – ${STATE} · CEP ${POSTAL_CODE}`,
    mapQuery: 'Estação das Docas, Belém, PA',
    whatsappMessage: `Olá! Gostaria de confirmar o endereço e horários de atendimento na unidade de ${CITY}.`,
  },

  faq: {
    eyebrow: 'PERGUNTAS FREQUENTES',
    title: 'Dúvidas Comuns Antes da Visita',
    subtitle: 'Respostas diretas para você chegar à clínica com total tranquilidade.',
    items: [
      {
        question: 'Preciso agendar horário para atendimento de emergência?',
        answer:
          'Não. Em casos de urgência ou emergência, o atendimento é imediato por ordem de gravidade. Se puder, envie uma mensagem rápida no WhatsApp avisando que está a caminho para nossa equipe preparar a triagem.',
        only24h: true,
      },
      {
        question: 'Vocês possuem área separada para atendimento de gatos?',
        answer:
          'Sim. Contamos com recepção e consultório adaptados para felinos, com manejo gentil, menor ruído e ambiente tranquilo para reduzir o estresse na visita.',
      },
      {
        question: 'Como é o primeiro atendimento?',
        answer:
          'Na primeira consulta, realizamos uma conversa detalhada sobre o histórico do pet, exame físico completo do focinho à cauda, conferimos a carteirinha de vacinação e montamos um plano preventivo sob medida.',
      },
      {
        question: 'A clínica aceita convênio ou plano pet?',
        answer:
          'Sim, atendemos pelos principais planos de saúde pet do mercado na modalidade credenciada ou reembolso. Envie o nome do seu convênio pelo WhatsApp para confirmarmos na hora.',
      },
      {
        question: 'Como faço para agendar consulta, vacinação ou banho e tosa?',
        answer:
          'Todo o agendamento é feito de forma rápida pelo nosso WhatsApp. Você escolhe o melhor dia e horário disponível, sem formulários longos nem espera ao telefone.',
      },
      {
        question: 'Os exames laboratoriais ficam prontos no mesmo dia?',
        answer:
          'A maioria dos exames de rotina (como hemograma e bioquímicos) e ultrassonografias são realizados no laboratório interno com liberação rápida no mesmo dia.',
      },
      {
        question: 'Como funciona a comunicação se o meu pet precisar de internação?',
        answer:
          'Enviamos boletins diários diretamente no seu WhatsApp com fotos, evolução clínica e informações passadas pelo veterinário responsável, além de horários combinados para visita.',
      },
      {
        question: 'Quais formas de pagamento são aceitas na clínica?',
        answer:
          'Aceitamos Pix, cartões de débito e crédito com opção de parcelamento em procedimentos cirúrgicos e tratamentos, sempre com orçamento claro apresentado antes.',
      },
    ] as FaqItem[],
  },

  ctaBanner: {
    eyebrow: 'CUIDE DE QUEM TE DÁ TANTO CARINHO',
    title: 'Agende a Consulta do Seu Pet Pelo WhatsApp',
    description: PLANTAO_24H
      ? `Tire dúvidas, consulte horários disponíveis ou chame o plantão 24h em poucos segundos com nossa equipe em ${CITY}.`
      : `Tire dúvidas e consulte horários disponíveis em poucos segundos com nossa equipe em ${CITY}.`,
    buttonLabel: 'Agendar no WhatsApp',
    image: '/src/assets/images/cta_happy_corgi_1796134850116.jpg',
    imageAlt: 'Cão Corgi sorrindo feliz deitado no gramado ensolarado',
  },
};
