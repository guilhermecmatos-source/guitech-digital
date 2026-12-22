import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { BudgetPanel } from "@/components/budget-panel";

export const metadata: Metadata = {
  title: "Criação de sites e sistemas web",
  description:
    "Site institucional, página de orçamento e vendas, sistema com login e dashboard e loja virtual. Valores de referência e orçamento sem compromisso.",
  alternates: { canonical: "/servicos" },
};

const services = [
  { title: "Página de orçamento e vendas", description: "Uma página direta para apresentar sua oferta e transformar visita em pedido de orçamento pelo WhatsApp ou formulário." },
  { title: "Site institucional", description: "Sua empresa apresentada com profissionalismo: serviços, história e canais de contato, funcionando no celular e no computador." },
  { title: "Site empresarial", description: "Estrutura completa para comunicar e organizar seu negócio na internet, com páginas para cada serviço." },
  { title: "Sistema com login e dashboard", description: "Área do cliente, painel de controle e banco de dados sob medida para organizar a operação da empresa." },
  { title: "Loja virtual", description: "Estrutura inicial de comércio online, definida conforme o escopo e os produtos que você vende." },
  { title: "Atualizações no site", description: "Ajustes e melhorias no site que você já tem, avaliados conforme o estado atual dele." },
];

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Criação de sites</p>
          <h1>Site certo para <span>trazer cliente.</span></h1>
          <p className="page-hero-copy">
            Só sites e sistemas web, feitos sob medida para o tamanho do seu negócio, com valor
            fechado antes de começar.
          </p>
        </div>
      </section>
      <section className="section section-muted">
        <div className="container service-detail-grid">
          {services.map((service, index) => (
            <article className="service-detail" key={service.title}>
              <p className="eyebrow">0{index + 1}</p>
              <h2>{service.title}</h2>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section quote-panel-section" id="painel-de-orcamentos">
        <div className="container">
          <SectionHeading
            eyebrow="Escolha o que precisa"
            title="Painel de Orçamentos"
            description="Consulte valores de referência, selecione o tipo de site e envie sua solicitação com os campos já preparados."
          />
          <BudgetPanel />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <p className="catalog-note">
            Os valores publicados são referências iniciais. O escopo e o valor final do seu site
            serão confirmados na proposta, antes de qualquer contratação.
          </p>
          <Link className="button button-primary" href="/orcamento">
            Pedir orçamento do meu site <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
