import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Portfólio de sites e sistemas",
  description:
    "Projetos reais da GuiTech Digital: site institucional, sistema de gestão de frotas com dashboard e plataforma com inteligência artificial.",
  alternates: { canonical: "/portfolio" },
};

const projects = [
  {
    name: "GuiTech Digital",
    kind: "Site institucional e orçamento",
    description: "Este site: apresentação de serviços, painel de orçamentos com valores de referência e contato direto pelo WhatsApp.",
    stack: "Next.js · React · TypeScript · Tailwind",
    href: "https://guitech.netlify.app",
    label: "Ver o site no ar",
  },
  {
    name: "FleetAI",
    kind: "Sistema de gestão de frotas",
    description: "Sistema completo com login, dashboard, solicitações e área de segurança: front-end, back-end e banco de dados MySQL.",
    stack: "Next.js · Node.js · Express · MySQL",
    href: "https://github.com/guilhermecmatos-source/Projeto_Final",
    label: "Ver no GitHub",
  },
  {
    name: "Nexus AI",
    kind: "Plataforma com inteligência artificial",
    description: "Plataforma inteligente que mostra o que dá para construir quando o negócio precisa de automação e IA.",
    stack: "TypeScript · IA · APIs",
    href: "https://github.com/guilhermecmatos-source",
    label: "Ver no GitHub",
  },
];

export default function PortfolioPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Portfólio</p>
          <h1>Projetos reais, <span>sem inventar cliente.</span></h1>
          <p className="page-hero-copy">
            Trabalho construído pela GuiTech que você pode abrir e conferir agora. Nenhum
            depoimento ou resultado inventado.
          </p>
        </div>
      </section>
      <section className="section section-muted">
        <div className="container service-detail-grid">
          {projects.map((project) => (
            <article className="service-detail" key={project.name}>
              <p className="eyebrow">{project.kind}</p>
              <h2>{project.name}</h2>
              <p>{project.description}</p>
              <p>{project.stack}</p>
              <a className="text-link" href={project.href} target="_blank" rel="noopener noreferrer">
                {project.label} <span aria-hidden="true">→</span>
              </a>
            </article>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="cta-panel">
            <div>
              <p className="eyebrow">Vamos conversar</p>
              <h2>Seu site pode ser o próximo aqui.</h2>
            </div>
            <Link className="button button-primary" href="/orcamento">
              Solicitar orçamento <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
