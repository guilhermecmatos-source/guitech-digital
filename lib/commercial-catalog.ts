export type CommercialService = {
  id: string;
  name: string;
  description: string;
  price: string;
  modality?: string;
};

export type ServiceCategory = {
  id: string;
  name: string;
  description: string;
  services: CommercialService[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "desenvolvimento-sites",
    name: "Desenvolvimento de Sites",
    description: "Presença digital clara, responsiva e alinhada ao seu projeto.",
    services: [
      {
        id: "landing-page",
        name: "Landing Page",
        description: "Página focada em apresentar uma oferta, serviço ou campanha.",
        price: "R$ 250 a R$ 400",
        modality: "Atendimento remoto",
      },
      {
        id: "site-institucional",
        name: "Site institucional",
        description: "Apresente sua empresa, serviços e canais de contato na web.",
        price: "R$ 450 a R$ 650",
        modality: "Atendimento remoto",
      },
      {
        id: "site-empresarial",
        name: "Site empresarial",
        description: "Uma estrutura web para comunicar e organizar seu negócio.",
        price: "R$ 650 a R$ 900",
        modality: "Atendimento remoto",
      },
      {
        id: "loja-virtual",
        name: "Loja virtual",
        description: "Estrutura inicial de comércio online, definida conforme o escopo.",
        price: "A partir de R$ 900",
        modality: "Atendimento remoto",
      },
      {
        id: "manutencao-sites",
        name: "Manutenção de sites",
        description: "Atualizações e ajustes avaliados de acordo com o site existente.",
        price: "Orçamento personalizado",
        modality: "Atendimento remoto",
      },
    ],
  },
  {
    id: "manutencao-computadores",
    name: "Manutenção de Computadores",
    description: "Cuidados, configuração e diagnóstico para seu computador.",
    services: [
      {
        id: "formatacao-windows",
        name: "Formatação e instalação do Windows",
        description: "Reinstalação e configuração inicial do sistema.",
        price: "R$ 100 a R$ 150",
      },
      {
        id: "programas-drivers",
        name: "Instalação de programas e drivers",
        description: "Instalação e configuração de software e drivers compatíveis.",
        price: "R$ 40 a R$ 60",
      },
      {
        id: "otimizacao-windows",
        name: "Otimização do Windows",
        description: "Avaliação e ajustes para melhorar a rotina de uso.",
        price: "R$ 60 a R$ 100",
      },
      {
        id: "diagnostico-tecnico",
        name: "Diagnóstico técnico",
        description: "Análise inicial para identificar sintomas e próximos passos.",
        price: "A partir de R$ 50",
      },
      {
        id: "montagem-computadores",
        name: "Montagem de computadores",
        description: "Montagem conforme componentes e necessidades informados.",
        price: "A partir de R$ 120",
      },
    ],
  },
  {
    id: "redes-conectividade",
    name: "Redes e Conectividade",
    description: "Configuração e organização de conexões e recursos locais.",
    services: [
      {
        id: "configuracao-roteadores",
        name: "Configuração de roteadores",
        description: "Configuração inicial e ajustes de conectividade.",
        price: "A partir de R$ 60",
      },
      {
        id: "rede-local",
        name: "Configuração de rede local",
        description: "Organização dos dispositivos e recursos de uma rede local.",
        price: "A partir de R$ 120",
      },
      {
        id: "compartilhamento-recursos",
        name: "Compartilhamento de impressoras e arquivos",
        description: "Configuração do acesso compartilhado entre dispositivos.",
        price: "A partir de R$ 70",
      },
      {
        id: "cabeamento-estruturado",
        name: "Cabeamento estruturado",
        description: "Escopo e materiais avaliados conforme o ambiente.",
        price: "Orçamento personalizado",
      },
    ],
  },
  {
    id: "suporte-tecnico",
    name: "Suporte Técnico",
    description: "Orientação e apoio para resolver necessidades de tecnologia.",
    services: [
      {
        id: "suporte-remoto",
        name: "Suporte remoto",
        description: "Ajuda técnica à distância, conforme compatibilidade e escopo.",
        price: "A partir de R$ 40",
        modality: "Atendimento remoto",
      },
      {
        id: "instalacao-softwares",
        name: "Instalação e configuração de softwares",
        description: "Instalação e ajustes de programas e ferramentas.",
        price: "A partir de R$ 40",
        modality: "Atendimento remoto",
      },
      {
        id: "problemas-windows",
        name: "Resolução de problemas no Windows",
        description: "Análise de erros e orientação sobre possíveis soluções.",
        price: "A partir de R$ 50",
        modality: "Atendimento remoto",
      },
      {
        id: "consultoria-tecnica",
        name: "Consultoria técnica",
        description: "Conversa para avaliar necessidades, alternativas e próximos passos.",
        price: "Orçamento personalizado",
        modality: "Atendimento remoto",
      },
    ],
  },
];

export type DigitalCourse = {
  id: string;
  name: string;
  category: string;
  href: string;
  artwork: "bible" | "technology";
};

export const digitalCourses: DigitalCourse[] = [
  {
    id: "conheca-sua-biblia",
    name: "Conheça Sua Bíblia de Capa a Capa",
    category: "Fé e Conhecimento Bíblico",
    href: "https://go.hotmart.com/Q108877176A",
    artwork: "bible",
  },
  {
    id: "informatica-rapida",
    name: "Informática Rápida",
    category: "Informática e Tecnologia",
    href: "https://go.hotmart.com/H108877209S",
    artwork: "technology",
  },
];

export function findCommercialService(serviceId: string) {
  for (const category of serviceCategories) {
    const service = category.services.find((item) => item.id === serviceId);
    if (service) return { category, service };
  }

  return null;
}

export function getServiceCategory(categoryId: string) {
  return serviceCategories.find((category) => category.id === categoryId) ?? null;
}
