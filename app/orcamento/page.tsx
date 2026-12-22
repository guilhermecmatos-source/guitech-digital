import type { Metadata } from "next";
import { BudgetForm } from "@/components/budget-form";
import { findSiteTypeOption, siteTypeForService } from "@/lib/commercial-catalog";

export const metadata: Metadata = {
  title: "Solicitar orçamento",
  description:
    "Conte à GuiTech Digital sobre o site que você quer e receba uma proposta clara, sem compromisso.",
  alternates: {
    canonical: "/orcamento",
  },
};

type BudgetPageProps = {
  searchParams: Promise<{ tipo?: string | string[]; service?: string | string[] }>;
};

function firstValue(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function BudgetPage({ searchParams }: BudgetPageProps) {
  const params = await searchParams;
  const requestedType = firstValue(params.tipo) ?? "";
  const legacyService = firstValue(params.service) ?? "";
  const selectedSiteType =
    findSiteTypeOption(requestedType)?.id ?? siteTypeForService(legacyService) ?? "";

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Solicitar orçamento</p>
          <h1>
            Vamos conversar sobre <span>o seu site?</span>
          </h1>
          <p className="page-hero-copy">
            Preencha o formulário rapidinho: nome, WhatsApp, o tipo de site e uma
            descrição com suas palavras. A gente responde com os próximos passos.
          </p>
        </div>
      </section>
      <section className="container budget-layout">
        <aside className="budget-aside">
          <p className="eyebrow">Próximos passos</p>
          <h2>Um pedido simples para começar.</h2>
          <p>
            Informe seu WhatsApp e conte o que você precisa. Seus dados são usados só
            para responder a este pedido; o site não os grava em banco próprio.
          </p>
          <ul className="check-list">
            <li>Explique o contexto com suas palavras</li>
            <li>Não inclua senhas ou dados sensíveis</li>
            <li>Valor fechado na proposta, sem surpresa</li>
          </ul>
        </aside>
<BudgetForm initialSiteType={selectedSiteType} />
      </section>
    </>
  );
}
