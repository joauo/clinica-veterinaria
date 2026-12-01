export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  icon:
    | 'stethoscope'
    | 'syringe'
    | 'cross'
    | 'tooth'
    | 'flask'
    | 'scissors'
    | 'bed'
    | 'siren';
  details: string;
  highlightNote: string;
  whatsappMessage: string;
}

export interface TeamMember {
  id: string;
  name: string;
  crmv: string;
  specialty: string;
  bio: string;
  image: string;
  imageAlt: string;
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
}

const WHATSAPP_PHONE = '5591984001234';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export const PAWWELL_CLINIC = {
  brand: {
    name: 'PawWell',
    subtitle: 'CLÍNICA VETERINÁRIA',
    tagline: 'Cuidando com amor, ciência e respeito em cada fase da vida do seu pet.',
    phoneDisplay: '(91) 98400-1234',
    phoneHref: 'tel:+5591984001234',
    whatsappDisplay: '(91) 98400-1234',
    whatsappDefaultMessage:
      'Olá! Gostaria de falar com a equipe da PawWell Clínica Veterinária para agendar um atendimento.',
    email: 'contato@pawwellvet.com.br',
    emailHref: 'mailto:contato@pawwellvet.com.br',
    addressLine1: 'Av. Governador José Malcher, 1480',
    addressLine2: 'Nazaré, Belém — PA · CEP 66060-230',
    hoursClinic: 'Consultas e estética: Seg a Sáb, 08h às 20h',
    hoursEmergency: 'Emergência e Internação: Aberto 24 horas',
    coordinates: {
      lat: -1.452184,
      lng: -48.485732,
    },
    copyright: '© 2025 PawWell Clínica Veterinária. Todos os direitos reservados.',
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
    eyebrow: 'CUIDADO COMPLETO E PLANTÃO 24H EM BELÉM',
    titleLine1: 'Cuidado Veterinário',
    titleHighlight: 'com Amor e',
    titleLine3: 'Excelência',
    description:
      'Atendimento médico humanizado, estrutura moderna e equipe apaixonada por animais — porque o seu melhor amigo merece segurança e carinho em todos os momentos.',
    primaryCta: 'Falar no WhatsApp agora',
    secondaryCta: 'Ver Serviços',
    image: '/src/assets/images/hero_pawwell_vet_1796134846445.jpg',
    imageAlt:
      'Médica veterinária da PawWell Clínica Veterinária sorrindo e abraçando um cão Golden Retriever e um gato',
    scriptCallout: 'Mais saúde,\nmais momentos\njuntos',
  },

  differentials: [
    {
      title: 'Atendimento 24h',
      subtitle: 'Plantão presencial contínuo para urgências e emergências.',
      icon: 'clock' as const,
    },
    {
      title: 'Equipe especializada',
      subtitle: 'Veterinários experientes e apaixonados pelo bem-estar animal.',
      icon: 'stethoscope' as const,
    },
    {
      title: 'Diagnóstico avançado',
      subtitle: 'Exames laboratoriais e de imagem com resultados ágeis no local.',
      icon: 'microscope' as const,
    },
    {
      title: 'Ambiente seguro',
      subtitle: 'Alas tranquilas e separadas para cães e gatos sem estresse.',
      icon: 'shield' as const,
    },
  ],

  services: {
    eyebrow: 'NOSSOS SERVIÇOS',
    title: 'Estrutura Completa para Cada Necessidade do Seu Pet',
    subtitle:
      'Da prevenção de rotina ao suporte intensivo 24 horas, reunimos especialidades e tecnologia em um só lugar.',
    items: [
      {
        id: 'consultas-gerais',
        title: 'Consultas gerais',
        description: 'Avaliação clínica completa, check-ups preventivos e orientação nutricional.',
        image: '/src/assets/images/service_checkups_1796134847434.jpg',
        imageAlt: 'Veterinária examinando um cão Golden Retriever em consulta de rotina',
        icon: 'stethoscope',
        highlightNote: 'Atendimento com hora marcada ou encaixe rápido',
        details:
          'Exame físico minucioso do focinho à cauda, auscultação cardíaca e pulmonar, avaliação dermatológica e orientações personalizadas para filhotes, adultos e pets idosos.',
        whatsappMessage:
          'Olá! Gostaria de agendar uma Consulta Geral para o meu pet na PawWell.',
      },
      {
        id: 'vacinacao',
        title: 'Vacinação',
        description: 'Protocolos vacinais atualizados e seguros para cães e gatos.',
        image: '/src/assets/images/service_vaccinations_1796134846773.jpg',
        imageAlt: 'Gato calmo recebendo vacinação de rotina com veterinária',
        icon: 'syringe',
        highlightNote: 'Vacinas importadas com controle rigoroso de temperatura',
        details:
          'Imunização individualizada conforme idade, estilo de vida e exposição do animal, com carteira atualizada e lembretes de reforço pelo WhatsApp.',
        whatsappMessage:
          'Olá! Quero informações e agendamento de Vacinação para o meu pet.',
      },
      {
        id: 'cirurgias',
        title: 'Cirurgias',
        description: 'Centro cirúrgico equipado com anestesia inalatória e monitoração contínua.',
        image: '/src/assets/images/service_surgery_1796134847922.jpg',
        imageAlt: 'Equipe cirúrgica veterinária em procedimento monitorado',
        icon: 'cross',
        highlightNote: 'Pré-operatório completo e pós-cirúrgico assistido',
        details:
          'Procedimentos eletivos e de alta complexidade realizados em ambiente estéril, com anestesista dedicado e acompanhamento atento na recuperação.',
        whatsappMessage:
          'Olá! Gostaria de conversar sobre avaliação para Cirurgia veterinária.',
      },
      {
        id: 'odontologia',
        title: 'Odontologia veterinária',
        description: 'Limpeza periodontal, profilaxia e tratamento de saúde bucal.',
        image: '/src/assets/images/service_dental_1796134847917.jpg',
        imageAlt: 'Cão Golden Retriever em avaliação odontológica veterinária',
        icon: 'tooth',
        highlightNote: 'Previne dor, mau hálito e doenças sistêmicas',
        details:
          'Remoção de tártaro com ultrassom odontológico, polimento dental e avaliação de gengivas para garantir conforto na alimentação e mais qualidade de vida.',
        whatsappMessage:
          'Olá! Gostaria de agendar uma avaliação de Odontologia Veterinária.',
      },
      {
        id: 'exames-laboratorio',
        title: 'Exames e laboratório',
        description: 'Hemograma, bioquímico, ultrassom e raio-X digital no mesmo local.',
        image: '/src/assets/images/service_diagnostics_1796134848587.jpg',
        imageAlt: 'Veterinária analisando exames de um cão em laboratório interno',
        icon: 'flask',
        highlightNote: 'Agilidade no diagnóstico para iniciar o tratamento sem espera',
        details:
          'Laboratório clínico próprio e exames de imagem de alta definição integrados diretamente ao prontuário do médico veterinário responsável.',
        whatsappMessage:
          'Olá! Preciso agendar Exames e Laboratório para o meu pet.',
      },
      {
        id: 'banho-tosa',
        title: 'Banho e tosa',
        description: 'Estética animal gentil com produtos hipoalergênicos e supervisão vet.',
        image: '/src/assets/images/service_grooming_1796134848962.jpg',
        imageAlt: 'Cãozinho peludo recebendo cuidados de banho e tosa',
        icon: 'scissors',
        highlightNote: 'Banho relaxante, corte de unhas e limpeza de ouvidos',
        details:
          'Ambiente climatizado e livre de gaiolas apertadas, com profissionais pacientes e cosméticos suaves respeitando peles sensíveis.',
        whatsappMessage:
          'Olá! Gostaria de agendar um horário de Banho e Tosa na PawWell.',
      },
      {
        id: 'internacao',
        title: 'Internação',
        description: 'Monitoramento clínico 24 horas com conforto térmico e boletins aos tutores.',
        image: '/src/assets/images/service_hospitalization_1796135562181.jpg',
        imageAlt: 'Cão descansando confortavelmente em internação monitorada 24h',
        icon: 'bed',
        highlightNote: 'Alas separadas para cães, gatos e doenças infecciosas',
        details:
          'Acompanhamento contínuo por médicos veterinários e enfermagem, controle rigoroso de dor, fluidoterapia de precisão e visitas programadas.',
        whatsappMessage:
          'Olá! Gostaria de informações sobre a estrutura de Internação 24h.',
      },
      {
        id: 'emergencia-24h',
        title: 'Atendimento de emergência 24 horas',
        description: 'Pronto-atendimento imediato para traumas, intoxicações e crises agudas.',
        image: '/src/assets/images/service_emergency_24h_1796135561584.jpg',
        imageAlt: 'Veterinária atendendo um cão em sala de emergência 24 horas',
        icon: 'siren',
        highlightNote: 'Sem necessidade de agendamento prévio em urgências',
        details:
          'Triagem rápida logo na chegada, estabilização imediata, oxigenoterapia, exames de urgência e suporte cirúrgico de plantão dia e noite.',
        whatsappMessage:
          'URGENTE: Preciso de atendimento de emergência 24h na PawWell agora.',
      },
    ] as ServiceItem[],
  },

  emergencyBanner: {
    badge: 'PLANTÃO PRESENCIAL 24 HORAS',
    headline: 'Seu pet precisa de atendimento urgente agora?',
    description:
      'Em situações como ingestão de substâncias tóxicas, falta de ar, febre alta, convulsões ou acidentes, cada minuto importa. Nossa equipe de emergência está de portas abertas 24 horas por dia, inclusive feriados, em Belém.',
    bullets: [
      'Triagem imediata na recepção sem burocracia',
      'Oxigenoterapia, exames rápidos e centro cirúrgico de prontidão',
      'Avise pelo WhatsApp que você está a caminho para prepararmos a sala',
    ],
    ctaLabel: 'Chamar Plantão 24h no WhatsApp',
    secondaryPhoneLabel: 'Ligar agora: (91) 98400-1234',
    image: '/src/assets/images/service_emergency_24h_1796135561584.jpg',
    imageAlt: 'Atendimento de emergência veterinária 24 horas na PawWell',
    whatsappMessage:
      'EMERGÊNCIA 24H: Estou com um pet precisando de atendimento imediato. Como devo proceder?',
  },

  about: {
    eyebrow: 'SOBRE A PAWWELL',
    titleLine1: 'Mais do que uma',
    titleLine2: 'Clínica Veterinária',
    description:
      'Na PawWell Clínica Veterinária, unimos medicina baseada em evidências, equipamentos modernos e um atendimento profundamente humano. Cada cão e gato é tratado pelo nome, com paciência, zero pressa e respeito absoluto ao vínculo que existe entre vocês.',
    ctaLabel: 'Conversar com a equipe no WhatsApp',
    image: '/src/assets/images/clinic_reception_dog_1796134849814.jpg',
    imageAlt:
      'Recepção moderna e acolhedora da clínica veterinária com iluminação natural e um Golden Retriever tranquilo',
    scriptOverlay: 'Mais carinho,\nmais saúde,\ntodos os dias',
    pillars: [
      {
        title: 'Atendimento acolhedor e sem pressa',
        subtitle: 'Manejo gentil para reduzir o medo e o estresse na consulta.',
        icon: 'heart' as const,
      },
      {
        title: 'Estrutura completa em Belém',
        subtitle: 'Consultórios, laboratório, imagem, cirurgia e internação integrados.',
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
        subtitle: 'Centenas de famílias paraenses acompanhadas em todas as fases.',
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
        crmv: 'CRMV-PA 00001 (fictício)',
        specialty: 'Clínica Geral e Medicina Preventiva',
        bio: 'Mais de 10 anos dedicados ao acompanhamento clínico de cães e gatos, check-ups geriátricos e planos preventivos individualizados.',
        image: '/src/assets/images/vet_camila_1796135562680.jpg',
        imageAlt: 'Foto da Dra. Camila Vasconcelos sorrindo com jaleco verde escuro na clínica',
      },
      {
        id: 'rafael',
        name: 'Dr. Rafael Monteiro',
        crmv: 'CRMV-PA 00002 (fictício)',
        specialty: 'Cirurgia Geral e Emergência 24h',
        bio: 'Responsável pelo centro cirúrgico e protocolos de estabilização intensiva, unindo precisão técnica e recuperação humanizada.',
        image: '/src/assets/images/vet_rafael_1796135563063.jpg',
        imageAlt: 'Foto do Dr. Rafael Monteiro sorrindo com estetoscópio na clínica veterinária',
      },
      {
        id: 'beatriz',
        name: 'Dra. Beatriz Almeida',
        crmv: 'CRMV-PA 00003 (fictício)',
        specialty: 'Medicina Felina e Diagnóstico por Imagem',
        bio: 'Especialista em atendimento amigável para gatos (Cat Friendly) e ultrassonografia abdominal de alta precisão.',
        image: '/src/assets/images/vet_mariana_1796135563863.jpg',
        imageAlt: 'Foto da Dra. Beatriz Almeida segurando com carinho um gato listrado',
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
          '“Cheguei desesperada de madrugada com meu Golden e fui atendida na mesma hora. A equipe salvou meu cachorro e me manteve informada o tempo todo pelo WhatsApp.”',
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
    title: 'Fácil Acesso no Coração de Belém/PA',
    subtitle:
      'Estacionamento na porta para embarque e desembarque confortável do seu pet, inclusive durante o plantão noturno.',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=-1.452184,-48.485732',
    openMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=-1.452184,-48.485732',
    embedUrl:
      'https://maps.google.com/maps?q=Av.+Gov.+Jose+Malcher+1480+Nazare+Belem+PA&hl=pt-BR&z=15&output=embed',
  },

  faq: {
    eyebrow: 'PERGUNTAS FREQUENTES',
    title: 'Dúvidas Comuns Antes da Visita',
    subtitle: 'Respostas diretas para você chegar à clínica com total tranquilidade.',
    items: [
      {
        question: 'Preciso agendar horário para atendimento de emergência 24 horas?',
        answer:
          'Não. Em casos de urgência ou emergência, o atendimento é imediato por ordem de gravidade. Se puder, envie uma mensagem rápida no WhatsApp avisando que está a caminho para nossa equipe já deixar a triagem preparada.',
      },
      {
        question: 'Vocês possuem área separada para atendimento de gatos?',
        answer:
          'Sim. Contamos com recepção e consultório adaptados para felinos, com manejo gentil, menor ruído e difusores calmantes para tornar a visita muito mais tranquila.',
      },
      {
        question: 'Como faço para agendar consulta de rotina, vacinação ou banho e tosa?',
        answer:
          'Todo o agendamento é feito de forma rápida pelo nosso WhatsApp. Você escolhe o melhor dia e horário disponível, sem formulários longos nem espera ao telefone.',
      },
      {
        question: 'Os exames laboratoriais ficam prontos no mesmo dia?',
        answer:
          'A maioria dos exames de rotina (como hemograma e bioquímicos) e ultrassonografias são realizados no laboratório interno com liberação rápida no mesmo dia.',
      },
      {
        question: 'Como funciona a comunicação se o meu pet precisar ficar internado?',
        answer:
          'Enviamos boletins diários diretamente no seu WhatsApp com fotos, evolução clínica e informações passadas pelo veterinário responsável, além de horários combinados para visita.',
      },
      {
        question: 'Quais formas de pagamento são aceitas na clínica?',
        answer:
          'Aceitamos Pix, cartões de débito e crédito com opção de parcelamento em procedimentos cirúrgicos e internações, sempre com orçamento apresentado de forma clara antes da realização.',
      },
    ] as FaqItem[],
  },

  ctaBanner: {
    eyebrow: 'CUIDE DE QUEM TE DÁ TANTO CARINHO',
    title: 'Agende a Consulta do Seu Pet Pelo WhatsApp',
    description:
      'Tire dúvidas, consulte horários disponíveis ou chame o plantão 24h em poucos segundos com nossa equipe em Belém.',
    buttonLabel: 'Agendar no WhatsApp',
    image: '/src/assets/images/cta_happy_corgi_1796134850116.jpg',
    imageAlt: 'Cão Corgi sorrindo feliz deitado no gramado ensolarado',
    scriptCallout: 'Pets felizes,\nlaços mais\nfortes',
  },
};
