import logoImg from '../assets/images/logo.jpg';
import resultImg1 from '../assets/images/image1.png';
import resultImg2 from '../assets/images/image2.png';
import resultImg3 from '../assets/images/imagem3.png';
import resultImg4 from '../assets/images/imagem4.png';
import video1Src from '../assets/video/video1.mp4';
import video2Src from '../assets/video/video2.mp4';
import video3Src from '../assets/video/video3.mp4';

export const STUDIO_INFO = {
  brandName: 'TopBrilho',
  fullName: 'Top Brilho Lava Jato',
  tagline: 'Estética Automotiva',
  address: 'Rua Tenente Moacir Matos, 815 — Montese',
  city: 'Montese, Fortaleza — CE',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Rua+Tenente+Moacir+Matos,+815,+Montese,+Fortaleza+-+CE',
  instagramUrl: 'https://www.instagram.com/topbrilho15?gwpx=OXAwNG4yNGF0ZHpl',
  instagramHandle: '@topbrilho15',
  phoneDisplay: '(85)998530-1365',
  phoneDigits: '5585985301365',
  secondaryPhoneDisplay: '(85) 98530-1365',
  secondaryPhoneDigits: '5585985301365',
  hoursSummary: 'Segunda a sábado: 7h às 17h30 · Domingos e feriados: 7h às 12h',
  hoursShort: 'Seg a sáb 7h–17h30 · Dom e feriados 7h–12h',
} as const;

export const STUDIO_IMAGES = {
  logo: logoImg,
  hero: '/src/assets/images/hero_detailing_studio_1798599354986.jpg',
  resultWhiteHatch: resultImg1,
  resultHybridEngine: resultImg2,
  resultRedPickup: resultImg3,
  resultBlueSedan: resultImg4,
  processFoamWash: '/src/assets/images/process_foam_wash_1798599354762.jpg',
} as const;

export type VehicleSize =
  | 'Moto'
  | 'Carro Pequeno'
  | 'Carro Médio'
  | 'Carro Grande'
  | 'Utilitário HR';

export type WashPackageKey = 'express' | 'premium' | 'gold';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  meta: string;
  quoteService: string;
  isFeaturedCta?: boolean;
}

export interface PriceRow {
  size: VehicleSize;
  label: string;
  examples: string;
  express: number | null;
  expressNote?: string;
  premium: number | null;
  gold: number | null;
  goldNote?: string;
}

export interface PackageLine {
  number: string;
  eyebrow: string;
  title: string;
  description: string;
  startingPrice: string;
  ctaLabel: string;
  quoteService: string;
  includes: string[];
  accent?: 'default' | 'gold';
}

export interface ReviewItem {
  author: string;
  role: string;
  service: string;
  quote: string;
}

export interface GalleryItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  imagePosition?: string;
  overlayTopLeft?: boolean;
  quoteService: string;
}

export interface VideoProofItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  /** Caminho ou URL do vídeo (.mp4). Deixe vazio enquanto o vídeo não for adicionado. */
  videoSrc: string;
  posterSrc?: string;
}

export interface DifferentialStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface QuoteFormState {
  name: string;
  car: string;
  porte: VehicleSize;
  estado: 'Uso diário' | '0 km / Seminovo';
  isEvOrHybrid: boolean;
  services: string[];
  notes: string;
}

export const VEHICLE_SIZES: VehicleSize[] = [
  'Moto',
  'Carro Pequeno',
  'Carro Médio',
  'Carro Grande',
  'Utilitário HR',
];

export const QUOTE_SERVICE_OPTIONS = [
  { label: 'Lavagem Express', value: 'Lavagem Express' },
  { label: 'Lavagem Premium', value: 'Lavagem Premium' },
  { label: 'Lavagem Gold', value: 'Lavagem Gold' },
  { label: 'Lavagem de Bancos', value: 'Lavagem de Bancos' },
  { label: 'Polimento Automotivo', value: 'Polimento Automotivo' },
  { label: 'Ceras Importadas', value: 'Enceramento com Ceras Importadas' },
  { label: 'Cristalização / Vitrificação', value: 'Cristalização / Vitrificação' },
  { label: 'Higienização de Ar', value: 'Higienização do Ar-Condicionado' },
  { label: 'Motor / Chassi', value: 'Limpeza de Motor / Chassi' },
  { label: 'Couro / Plásticos', value: 'Hidratação de Couro / Plásticos' },
  { label: 'Quero avaliação', value: 'Não sei, quero uma avaliação' },
] as const;

export const SERVICES_CATALOG: ServiceItem[] = [
  {
    id: 'lavagem-express',
    title: 'Lavagem Express',
    description: 'Lavagem + aspiração + cera de carnaúba (Moto: lavagem completa + cera de carnaúba).',
    meta: 'A partir de R$ 24,99',
    quoteService: 'Lavagem Express',
  },
  {
    id: 'lavagem-premium',
    title: 'Lavagem Premium',
    description:
      'Lavagem + aspiração + limpeza interna + cera de carnaúba + lavagem de chassi + lubrificação.',
    meta: 'A partir de R$ 74,99',
    quoteService: 'Lavagem Premium',
  },
  {
    id: 'lavagem-gold',
    title: 'Lavagem Gold',
    description: 'Serviços da Premium + lavagem do motor.',
    meta: 'A partir de R$ 79,99',
    quoteService: 'Lavagem Gold',
  },
  {
    id: 'lavagem-bancos',
    title: 'Lavagem de Bancos',
    description: 'Higienização profunda de bancos em tecido, couro e sintético.',
    meta: 'Higienização',
    quoteService: 'Lavagem de Bancos',
  },
  {
    id: 'polimento-automotivo',
    title: 'Polimento Automotivo',
    description: 'Correção de riscos, brilho intenso e proteção da pintura.',
    meta: 'Correção',
    quoteService: 'Polimento Automotivo',
  },
  {
    id: 'enceramento-importado',
    title: 'Enceramento com Ceras Importadas',
    description: 'Brilho prolongado, proteção e acabamento premium.',
    meta: 'Brilho',
    quoteService: 'Enceramento com Ceras Importadas',
  },
  {
    id: 'cristalizacao',
    title: 'Cristalização da Pintura',
    description: 'Proteção de longa duração contra sujeira, sol e chuva.',
    meta: 'Proteção',
    quoteService: 'Cristalização / Vitrificação',
  },
  {
    id: 'vitrificacao',
    title: 'Vitrificação Automotiva',
    description: 'Proteção avançada, brilho intenso e alta durabilidade.',
    meta: 'Alta durabilidade',
    quoteService: 'Cristalização / Vitrificação',
  },
  {
    id: 'higienizacao-ar',
    title: 'Higienização do Ar-Condicionado',
    description: 'Limpeza do sistema, elimina odores e bactérias.',
    meta: 'Saúde interna',
    quoteService: 'Higienização do Ar-Condicionado',
  },
  {
    id: 'limpeza-motor',
    title: 'Limpeza de Motor',
    description: 'Lavagem técnica do motor, mais segurança e conservação.',
    meta: 'Técnica',
    quoteService: 'Limpeza de Motor / Chassi',
  },
  {
    id: 'lavagem-chassi',
    title: 'Lavagem de Chassi',
    description: 'Limpeza completa, removendo sujeiras e resíduos.',
    meta: 'Conservação',
    quoteService: 'Limpeza de Motor / Chassi',
  },
  {
    id: 'hidratacao-couro',
    title: 'Hidratação de Couro',
    description: 'Nutrição, maciez e maior durabilidade do couro.',
    meta: 'Interior',
    quoteService: 'Hidratação de Couro / Plásticos',
  },
  {
    id: 'revitalizacao-plasticos',
    title: 'Revitalização de Plásticos',
    description: 'Limpeza e restauração de plásticos internos e externos.',
    meta: 'Acabamento',
    quoteService: 'Hidratação de Couro / Plásticos',
  },
  {
    id: 'pneu-pretinho',
    title: 'Aplicação de Pneu Pretinho',
    description: 'Brilho intenso e proteção para os pneus.',
    meta: 'Rodas',
    quoteService: 'Lavagem Express',
  },
  {
    id: 'descontaminacao-pintura',
    title: 'Descontaminação de Pintura',
    description: 'Remove impurezas e deixa a superfície pronta para proteção.',
    meta: 'Preparação',
    quoteService: 'Polimento Automotivo',
  },
  {
    id: 'avaliacao',
    title: 'Não sabe qual escolher?',
    description: 'Mande o modelo do seu veículo. A gente indica o serviço ideal.',
    meta: 'Solicitar avaliação',
    quoteService: 'Não sei, quero uma avaliação',
    isFeaturedCta: true,
  },
];

export const OFFICIAL_PRICE_TABLE: PriceRow[] = [
  {
    size: 'Moto',
    label: 'Moto',
    examples: 'Street, scooter e trail',
    express: 24.99,
    expressNote: 'Lavagem completa + aplicação de cera de carnaúba.',
    premium: null,
    gold: null,
  },
  {
    size: 'Carro Pequeno',
    label: 'Carro Pequeno',
    examples: 'Hatch compacto',
    express: 39.99,
    premium: 74.99,
    gold: 79.99,
  },
  {
    size: 'Carro Médio',
    label: 'Carro Médio',
    examples: 'Sedã e hatch médio',
    express: 49.99,
    premium: 84.99,
    gold: 94.99,
  },
  {
    size: 'Carro Grande',
    label: 'Carro Grande',
    examples: 'SUV e picape',
    express: 69.99,
    premium: 129.99,
    gold: 139.99,
  },
  {
    size: 'Utilitário HR',
    label: 'Lavagem HR',
    examples: 'Utilitário e caminhão leve',
    express: null,
    premium: null,
    gold: 139.99,
    goldNote:
      'Lavagem + aspiração + limpeza interna + cera de carnaúba + lavagem de chassi + lavagem de motor.',
  },
];

export const PACKAGE_LINES: PackageLine[] = [
  {
    number: '01',
    eyebrow: 'Lavagem Express',
    title: 'Agilidade no dia a dia',
    description:
      'Lavagem + aspiração + cera de carnaúba. Para motos: lavagem completa + aplicação de cera de carnaúba.',
    startingPrice: 'A partir de R$ 24,99',
    ctaLabel: 'Agendar Express',
    quoteService: 'Lavagem Express',
    includes: [
      'Lavagem completa',
      'Aspiração interna (carros)',
      'Aplicação de cera de carnaúba',
      'Moto R$ 24,99 · Peq. R$ 39,99 · Méd. R$ 49,99 · Gr. R$ 69,99',
    ],
  },
  {
    number: '02',
    eyebrow: 'Lavagem Premium',
    title: 'Completa com chassi e lubrificação',
    description:
      'Lavagem + aspiração + limpeza interna + cera de carnaúba + lavagem de chassi + lubrificação.',
    startingPrice: 'A partir de R$ 74,99',
    ctaLabel: 'Agendar Premium',
    quoteService: 'Lavagem Premium',
    includes: [
      'Lavagem + aspiração + limpeza interna',
      'Aplicação de cera de carnaúba',
      'Lavagem de chassi',
      'Lubrificação · Peq. R$ 74,99 · Méd. R$ 84,99 · Gr. R$ 129,99',
    ],
  },
  {
    number: '03',
    eyebrow: 'Lavagem Gold',
    title: 'Serviços da Premium + motor',
    description:
      'Todos os serviços da Lavagem Premium somados à lavagem técnica do motor. Disponível também para HR.',
    startingPrice: 'A partir de R$ 79,99',
    ctaLabel: 'Agendar Gold',
    quoteService: 'Lavagem Gold',
    accent: 'gold',
    includes: [
      'Todos os itens da Lavagem Premium',
      'Lavagem do motor',
      'Cera de carnaúba, chassi e lubrificação',
      'Peq. R$ 79,99 · Méd. R$ 94,99 · Gr. e HR R$ 139,99',
    ],
  },
  {
    number: '04',
    eyebrow: 'Proteção & Estética',
    title: 'Polimento e vitrificação',
    description:
      'Descontaminação, polimento automotivo, cristalização, vitrificação, higienização de bancos, ar-condicionado e hidratação de couro.',
    startingPrice: 'Sob avaliação',
    ctaLabel: 'Solicitar avaliação',
    quoteService: 'Cristalização / Vitrificação',
    includes: [
      'Descontaminação e correção de pintura',
      'Cristalização e vitrificação cerâmica',
      'Higienização de bancos e ar-condicionado',
      'Hidratação de couro e plásticos',
    ],
  },
];

export const CLIENT_REVIEWS: ReviewItem[] = [
  {
    author: 'Rafael C.',
    role: 'Cliente verificado',
    service: 'Lavagem completa',
    quote:
      'Excelente atendimento desde a chegada. O carro ficou limpo por dentro e por fora, com atenção especial nas rodas e nos vidros.',
  },
  {
    author: 'Lucas F.',
    role: 'Cliente verificado',
    service: 'Lavagem Gold',
    quote:
      'Serviço muito caprichado! Fiz a Lavagem Gold e o resultado na pintura e no cofre do motor superou as expectativas. Recomendo.',
  },
  {
    author: 'Geneide S.',
    role: 'Cliente verificado',
    service: 'Higienização interna',
    quote:
      'Fiz higienização de bancos e ar-condicionado. Acabou com todo odor e os bancos ficaram com aspecto de novos.',
  },
  {
    author: 'Gabriel S.',
    role: 'Cliente verificado',
    service: 'Polimento e cristalização',
    quote:
      'Deixei meu carro para fazer polimento e cristalização. Voltou com brilho espelhado e proteção na pintura!',
  },
];

export const RESULT_GALLERY: GalleryItem[] = [
  {
    id: 'acabamento-externo',
    tag: 'Lavagem Gold',
    title: 'Acabamento externo e rodas',
    description: 'Brilho intenso na pintura, caixas de roda limpas e pneu pretinho aplicado.',
    image: STUDIO_IMAGES.resultWhiteHatch,
    alt: 'Hatch branco com acabamento espelhado após Lavagem Gold na Top Brilho',
    imagePosition: 'object-[60%_68%]',
    overlayTopLeft: true,
    quoteService: 'Lavagem Gold',
  },
  {
    id: 'limpeza-motor',
    tag: 'Motor',
    title: 'Limpeza técnica de motor',
    description: 'Remoção de poeira e resíduos com segurança, inclusive em veículos híbridos.',
    image: STUDIO_IMAGES.resultHybridEngine,
    alt: 'Cofre do motor híbrido limpo e protegido após limpeza técnica de motor',
    imagePosition: 'object-center',
    quoteService: 'Limpeza de Motor / Chassi',
  },
  {
    id: 'polimento-picapes',
    tag: 'Polimento',
    title: 'Carros grandes e picapes',
    description: 'Correção de riscos, enceramento importado e revitalização de plásticos.',
    image: STUDIO_IMAGES.resultRedPickup,
    alt: 'Picape vermelha com brilho intenso após polimento automotivo',
    imagePosition: 'object-center',
    quoteService: 'Polimento Automotivo',
  },
  {
    id: 'vitrificacao',
    tag: 'Vitrificação',
    title: 'Cristalização e vitrificação',
    description: 'Proteção duradoura contra sol, chuva e sujeira com reflexo profundo.',
    image: STUDIO_IMAGES.resultBlueSedan,
    alt: 'Hatch esportivo azul com pintura vitrificada e reflexo profundo',
    imagePosition: 'object-center',
    quoteService: 'Cristalização / Vitrificação',
  },
];

export const VIDEO_PROOFS: VideoProofItem[] = [
  {
    id: 'video-lavagem-gold',
    tag: 'Lavagem Gold',
    title: 'Antes e depois completo',
    description: 'Bastidores da lavagem detalhada, chassi, motor e acabamento final.',
    videoSrc: video1Src,
  },
  {
    id: 'video-polimento',
    tag: 'Polimento & Brilho',
    title: 'Correção e vitrificação',
    description: 'Resultado real da pintura sob iluminação de inspeção.',
    videoSrc: video2Src,
  },
  {
    id: 'video-higienizacao',
    tag: 'Higienização',
    title: 'Interior renovado',
    description: 'Limpeza profunda de bancos, couro e sistema de ar-condicionado.',
    videoSrc: video3Src,
  },
];

export const DIFFERENTIAL_STEPS: DifferentialStep[] = [
  {
    number: '01',
    title: 'Qualidade garantida',
    description: 'Inspeção de cada detalhe da lataria, rodas e interior.',
  },
  {
    number: '02',
    title: 'Agilidade no atendimento',
    description: 'Processo organizado para cumprir o prazo combinado.',
  },
  {
    number: '03',
    title: 'Produtos premium',
    description: 'Ceras importadas, shampoos neutros e vitrificadores.',
  },
  {
    number: '04',
    title: 'Profissionais qualificados',
    description: 'Equipe preparada para motos, carros e utilitários HR.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-diferenca',
    question: 'Qual a diferença entre Lavagem Express, Premium e Gold?',
    answer:
      'A Express inclui lavagem, aspiração e cera de carnaúba (para motos: lavagem completa + cera de carnaúba). A Premium inclui lavagem, aspiração, limpeza interna, cera de carnaúba, lavagem de chassi e lubrificação. A Gold reúne todos os serviços da Premium + lavagem do motor.',
  },
  {
    id: 'faq-agendar',
    question: 'Como faço para agendar ou pedir orçamento?',
    answer:
      `Clique em "Agendar" aqui no site ou fale direto pelo WhatsApp ${STUDIO_INFO.phoneDisplay} informando o modelo do veículo e o serviço desejado.`,
  },
  {
    id: 'faq-motos-hr',
    question: 'Vocês atendem motos e utilitários HR?',
    answer:
      'Sim! Temos Lavagem Express para Moto (R$ 24,99 com lavagem completa + aplicação de cera de carnaúba) e Lavagem Gold específica para HR (R$ 139,99 com lavagem, aspiração, limpeza interna, cera de carnaúba, lavagem de chassi e lavagem de motor).',
  },
  {
    id: 'faq-cristalizacao-vitrificacao',
    question: 'Qual a diferença entre Cristalização e Vitrificação?',
    answer:
      'A cristalização protege a pintura contra sujeira, sol e chuva com brilho renovado. A vitrificação oferece uma camada cerâmica de proteção ainda mais avançada, brilho intenso e alta durabilidade.',
  },
  {
    id: 'faq-motor-hibrido',
    question: 'A limpeza de motor é segura para carros modernos e híbridos?',
    answer:
      'Sim. Realizamos lavagem técnica com proteção de módulos e conexões sensíveis, utilizando produtos específicos para conservar plásticos, mangueiras e metais.',
  },
  {
    id: 'faq-higienizacao',
    question: 'Vocês fazem higienização de bancos e ar-condicionado?',
    answer:
      'Sim. Fazemos lavagem profunda de bancos em tecido, couro e sintético, hidratação de couro e higienização completa do sistema de ar-condicionado para eliminar odores e bactérias.',
  },
];

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
  });
}

export function getTablePrice(size: VehicleSize, serviceName: string): number | null {
  const row = OFFICIAL_PRICE_TABLE.find((r) => r.size === size);
  if (!row) return null;
  if (serviceName === 'Lavagem Express') return row.express;
  if (serviceName === 'Lavagem Premium') return row.premium;
  if (serviceName === 'Lavagem Gold') return row.gold;
  return null;
}

export function calculateEstimatedTotal(state: QuoteFormState): {
  subtotal: number | null;
  hasCustomServices: boolean;
  pricedServices: { label: string; value: number }[];
} {
  const pricedServices: { label: string; value: number }[] = [];
  let hasCustomServices = false;

  for (const service of state.services) {
    const price = getTablePrice(state.porte, service);
    if (price !== null) {
      pricedServices.push({ label: service, value: price });
    } else {
      hasCustomServices = true;
    }
  }

  if (pricedServices.length === 0) {
    return { subtotal: null, hasCustomServices, pricedServices };
  }

  const subtotal = pricedServices.reduce((acc, item) => acc + item.value, 0);
  return { subtotal, hasCustomServices, pricedServices };
}

export function buildWhatsAppMessage(state: QuoteFormState): string {
  const lines = ['Olá! Gostaria de um orçamento na Top Brilho Lava Jato:'];
  if (state.name.trim()) lines.push(`Nome: ${state.name.trim()}`);
  if (state.car.trim()) lines.push(`Veículo: ${state.car.trim()}`);
  lines.push(`Porte: ${state.porte}`);
  lines.push(`Tipo: ${state.estado}`);
  if (state.isEvOrHybrid) lines.push('Elétrico/Híbrido: Sim');
  if (state.services.length > 0) {
    lines.push(`Serviços: ${state.services.join(', ')}`);
  }

  const estimate = calculateEstimatedTotal(state);
  if (estimate.subtotal !== null) {
    const suffix = estimate.hasCustomServices ? ' (+ itens sob avaliação)' : '';
    lines.push(`Valor estimado da tabela: ${formatBRL(estimate.subtotal)}${suffix}`);
  }

  if (state.notes.trim()) lines.push(`Obs.: ${state.notes.trim()}`);
  return lines.join('\n');
}

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${STUDIO_INFO.phoneDigits}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
