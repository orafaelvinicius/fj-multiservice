export type ServiceCategory = 'refrigeracao' | 'eletrica';
export type ServiceSegment = 'residencial' | 'industrial';
export type SegmentFilter = 'todos' | ServiceSegment;

export interface ServiceItem {
  id: string;
  category: ServiceCategory;
  segment: ServiceSegment;
  title: string;
}

export interface ServicePillar {
  category: ServiceCategory;
  badge: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  selectValue: 'Refrigeração' | 'Elétrica';
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    category: 'refrigeracao',
    badge: 'Refrigeração & Climatização',
    title: 'Ar-Condicionado, Câmaras Frias e Equipamentos de Frio',
    description:
      'Conforto térmico, eficiência energética e conservação segura para residências, comércios e operações industriais.',
    image: '/images/servico-refrigeracao.png',
    imageAlt: 'Técnico realizando higienização e manutenção de ar-condicionado split',
    ctaLabel: 'Solicitar orçamento de refrigeração',
    selectValue: 'Refrigeração',
  },
  {
    category: 'eletrica',
    badge: 'Elétrica Residencial & Industrial',
    title: 'Instalações, Quadros, Comandos e Emergências Elétricas',
    description:
      'Segurança para sua rede elétrica residencial ou planta industrial, evitando curtos, quedas de energia e sobrecargas.',
    image: '/images/servico-eletrica.png',
    imageAlt: 'Eletricista organizando quadro de distribuição elétrica com segurança',
    ctaLabel: 'Solicitar orçamento elétrico',
    selectValue: 'Elétrica',
  },
];

export const SERVICES: ServiceItem[] = [
  // Refrigeração - Residencial
  {
    id: 'ref-res-1',
    category: 'refrigeracao',
    segment: 'residencial',
    title: 'Instalação completa de ar-condicionado Split e Inverter',
  },
  {
    id: 'ref-res-2',
    category: 'refrigeracao',
    segment: 'residencial',
    title: 'Limpeza, higienização profunda e eliminação de odores',
  },
  {
    id: 'ref-res-3',
    category: 'refrigeracao',
    segment: 'residencial',
    title: 'Recarga de gás refrigerante e teste de vazamentos',
  },
  {
    id: 'ref-res-4',
    category: 'refrigeracao',
    segment: 'residencial',
    title: 'Manutenção de geladeiras, freezers e adegas residenciais',
  },
  // Refrigeração - Industrial
  {
    id: 'ref-ind-1',
    category: 'refrigeracao',
    segment: 'industrial',
    title: 'Manutenção preventiva e corretiva de câmaras frias e balcões comerciais',
  },
  {
    id: 'ref-ind-2',
    category: 'refrigeracao',
    segment: 'industrial',
    title: 'Sistemas VRF, multi-split, self-contained e climatização de galpões',
  },
  {
    id: 'ref-ind-3',
    category: 'refrigeracao',
    segment: 'industrial',
    title: 'Contratos de manutenção periódica e planos PMOC',
  },
  // Elétrica - Residencial
  {
    id: 'ele-res-1',
    category: 'eletrica',
    segment: 'residencial',
    title: 'Instalação e organização completa de quadros de distribuição',
  },
  {
    id: 'ele-res-2',
    category: 'eletrica',
    segment: 'residencial',
    title: 'Troca de disjuntores, DR, DPS e adequação de fiação',
  },
  {
    id: 'ele-res-3',
    category: 'eletrica',
    segment: 'residencial',
    title: 'Instalação de tomadas, chuveiros elétricos e iluminação LED',
  },
  {
    id: 'ele-res-4',
    category: 'eletrica',
    segment: 'residencial',
    title: 'Diagnóstico e correção rápida de curtos, quedas e sobrecargas',
  },
  // Elétrica - Industrial
  {
    id: 'ele-ind-1',
    category: 'eletrica',
    segment: 'industrial',
    title: 'Montagem e manutenção de quadros de comando, CCM e redes trifásicas',
  },
  {
    id: 'ele-ind-2',
    category: 'eletrica',
    segment: 'industrial',
    title: 'Dimensionamento de carga, aterramento e adequação às normas NR-10 / NBR 5410',
  },
  {
    id: 'ele-ind-3',
    category: 'eletrica',
    segment: 'industrial',
    title: 'Iluminação industrial de alta eficiência e manutenção preventiva em máquinas',
  },
];
