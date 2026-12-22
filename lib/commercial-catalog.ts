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
    name: "Criação de Sites",
    description: "Presença digital clara, responsiva e feita para trazer cliente.",
    services: [
      {
        id: "landing-page",
        name: "Página de orçamento e vendas",
        description: "Página focada em apresentar uma oferta e transformar visita em pedido de orçamento.",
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
        description: "Estrutura web completa para comunicar e organizar seu negócio.",
        price: "R$ 650 a R$ 900",
        modality: "Atendimento remoto",
      },
      {
        id: "sistema-web",
        name: "Sistema com login e dashboard",
        description: "Área do cliente, painel de controle e banco de dados sob medida.",
        price: "Orçamento personalizado",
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
        id: "atualizacao-sites",
        name: "Atualizações no site",
        description: "Ajustes e melhorias avaliados de acordo com o site existente.",
        price: "Orçamento personalizado",
        modality: "Atendimento remoto",
      },
    ],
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
