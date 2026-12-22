import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Sites para empresas",
  description:
    "Site institucional, página de orçamento e sistema com login e dashboard para empresas, com proposta clara e valor fechado.",
  alternates: { canonical: "/empresas" },
};

const models = [
  { title: "Site que apresenta", description: "Site institucional para a empresa ser encontrada, passar confiança e receber pedidos de orçamento." },
  { title: "Página que vende", description: "Página de orçamento e vendas para divulgar uma oferta específica no Instagram, no Threads e no WhatsApp." },
  { title: "Sistema que organiza", description: "Sistema web com login, dashboard e banco de dados para organizar clientes, pedidos e a rotina da equipe." },
];

export default function BusinessPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Para empresas</p>
          <h1>Um site à altura <span>do seu negócio.</span></h1>
          <p className="page-hero-copy">
            Sua empresa na internet do jeito certo: rápida no celular, clara para o cliente e
            pronta para receber orçamento.
          </p>
        </div>
      </section>
      <section className="section section-muted">
        <div className="container">
          <SectionHeading eyebrow="Formatos" title="Um modelo para cada momento da empresa." />
          <div className="business-models">
            {models.map((model, index) => (
              <article className="model-card" key={model.title}>
                <p className="eyebrow">0{index + 1}</p>
                <h3>{model.title}</h3>
                <p>{model.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container split-layout">
          <div className="split-copy">
            <p className="eyebrow">Como começar</p>
            <h2 className="section-heading-title">Uma conversa sobre o seu negócio.</h2>
            <p>
              Você conta o que a empresa faz e o que espera do site. A proposta volta com escopo,
              prazo e valor fechados, sem compromisso.
            </p>
          </div>
          <div className="step-list">
            <article className="step-card"><span className="step-number">01</span><div><h3>Conversa</h3><p>Entendemos o negócio e o objetivo do site.</p></div></article>
            <article className="step-card"><span className="step-number">02</span><div><h3>Proposta clara</h3><p>Escopo, prazo e valor fechados antes de começar.</p></div></article>
            <article className="step-card"><span className="step-number">03</span><div><h3>Site no ar</h3><p>Entrega funcionando no celular e no computador, com orientação de uso.</p></div></article>
          </div>
        </div>
      </section>
      <section className="section section-muted">
        <div className="container">
          <div className="cta-panel">
            <div>
              <p className="eyebrow">Sua empresa</p>
              <h2>Vamos colocar seu negócio na internet?</h2>
            </div>
            <Link className="button button-primary" href="/orcamento">
              Pedir orçamento <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
