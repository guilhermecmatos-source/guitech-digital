import type { Metadata } from "next";
import { BudgetForm } from "@/components/budget-form";
import { findCommercialService, getServiceCategory } from "@/lib/commercial-catalog";

export const metadata: Metadata = {
  title: "Solicitar orçamento",
  description:
    "Conte à GuiTech Digital sobre o site que você quer e receba uma proposta clara, sem compromisso.",
  alternates: {
    canonical: "/orcamento",
  },
};

type BudgetPageProps = {
  searchParams: Promise<{ category?: string | string[]; service?: string | string[] }>;
};

function firstValue(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function BudgetPage({ searchParams }: BudgetPageProps) {
  const params = await searchParams;
  const selectedServiceId = firstValue(params.service) ?? "";
  const selectedService = findCommercialService(selectedServiceId);
  const requestedCategory = firstValue(params.category);
  const selectedCategory =
    selectedService?.category ??
    (requestedCategory ? getServiceCategory(requestedCategory) : null);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Solicitar orçamento</p>
          <h1>
            Vamos conversar sobre <span>o seu site?</span>
          </h1>
          <p className="page-hero-copy">
            Envie alguns detalhes para que a necessidade possa ser avaliada. O escopo e as
            condições são combinados depois do primeiro contato.
          </p>
        </div>
      </section>
      <section className="container budget-layout">
        <aside className="budget-aside">
          <p className="eyebrow">Próximos passos</p>
          <h2>Um pedido simples para começar.</h2>
          <p>
            Informe um contato e descreva sua necessidade. Os dados são encaminhados por e-mail
            para responder à solicitação; o site não os grava em banco próprio.
          </p>
          <ul className="check-list">
            <li>Explique o contexto com suas palavras</li>
            <li>Não inclua senhas ou dados sensíveis</li>
            <li>Valores e disponibilidade serão confirmados depois</li>
          </ul>
        </aside>
        <BudgetForm
          initialCategory={selectedCategory?.id ?? ""}
          initialService={selectedService?.service.id ?? ""}
        />
      </section>
    </>
  );
}
