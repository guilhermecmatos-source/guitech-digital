export const siteConfig = {
  name: "GuiTech Digital",
  slogan: "Tecnologia, conhecimento e soluções para você.",
  description:
    "Suporte técnico, desenvolvimento de sites e cursos digitais. Tecnologia, conhecimento e soluções para você.",
  navigation: [
    { href: "/servicos#painel-de-orcamentos", label: "Serviços e preços" },
    { href: "/empresas", label: "Para empresas" },
    { href: "/cursos", label: "Cursos" },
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
