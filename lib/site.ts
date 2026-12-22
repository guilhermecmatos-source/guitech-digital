export const siteConfig = {
  name: "GuiTech Digital",
  slogan: "Criação de sites e sistemas web em Palmas - TO.",
  description:
    "Criação de sites e sistemas web sob medida em Palmas - TO: site institucional, página de orçamento e sistema com login e dashboard. Responsivo, rápido e com orçamento claro.",
  navigation: [
    { href: "/#sites", label: "Sites" },
    { href: "/#projetos", label: "Projetos" },
    { href: "/servicos#painel-de-orcamentos", label: "Serviços e preços" },
    { href: "/portfolio", label: "Portfólio" },
  ],
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5563992697293",
  whatsappDisplay: "(63) 99269-7293",
  websiteUrl: "https://guitech.netlify.app",
} as const;

export function getWhatsAppUrl(message?: string): string | null {
  const number = siteConfig.whatsappNumber.replace(/\D/g, "");

  if (!number) {
    return null;
  }

  const params = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${number}${params}`;
}
