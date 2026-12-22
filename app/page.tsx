import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { Service, ServiceCard } from "@/components/service-card";
import { getWhatsAppUrl, siteConfig } from "@/lib/site";

const siteServices: Service[] = [
  {
    number: "01",
    title: "Site institucional",
    description:
      "Sua empresa apresentada com profissionalismo: quem você é, o que faz e como o cliente fala com você.",
    details: [
      "Páginas de serviços e contato",
      "Botão de WhatsApp direto",
      "Funciona no celular e no computador",
    ],
  },
  {
    number: "02",
    title: "Página de orçamento e vendas",
    description:
      "Uma página feita para transformar visita em pedido de orçamento, sem o cliente se perder no caminho.",
    details: [
      "Oferta clara, sem enrolação",
      "Formulário ou WhatsApp em um clique",
      "Ideal para divulgar no Instagram e no Threads",
    ],
  },
  {
    number: "03",
    title: "Sistema com login e dashboard",
    description:
      "Quando o site precisa ir além: área do cliente, painel de controle e banco de dados organizando tudo.",
    details: [
      "Login seguro para você e sua equipe",
      "Dashboard com os números do negócio",
      "Banco de dados sob medida",
    ],
  },
];

const projects = [
  {
    name: "GuiTech Digital",
    kind: "Site institucional e orçamento",
    description:
      "Este site que você está vendo: apresentação de serviços, painel de orçamentos e contato direto pelo WhatsApp.",
    stack: "Next.js · React · TypeScript",
    href: "https://guitech.netlify.app",
    linkLabel: "Ver o site no ar",
  },
  {
    name: "FleetAI",
    kind: "Sistema de gestão de frotas",
    description:
      "Sistema completo com login, dashboard, solicitações e segurança: front-end, back-end e banco de dados trabalhando juntos.",
    stack: "Next.js · Node.js · MySQL",
    href: "https://github.com/guilhermecmatos-source/Projeto_Final",
    linkLabel: "Ver no GitHub",
  },
  {
    name: "Nexus AI",
    kind: "Plataforma com inteligência artificial",
    description:
      "Projeto de plataforma inteligente, mostrando o que dá para construir quando o negócio precisa de automação.",
    stack: "TypeScript · IA · APIs",
    href: "https://github.com/guilhermecmatos-source",
    linkLabel: "Ver no GitHub",
  },
];

const steps = [
  {
    number: "01",
    title: "Conversa sem compromisso",
    description:
      "Você conta o que precisa pelo WhatsApp ou pelo formulário. Sem termo técnico, do seu jeito.",
  },
  {
    number: "02",
    title: "Proposta clara",
    description:
      "Você recebe o que será feito, o prazo e o valor, tudo fechado antes de começar. Sem surpresa depois.",
  },
  {
    number: "03",
    title: "Construção com acompanhamento",
    description:
      "O site nasce e você vê o andamento. Ajustes combinados entram no caminho, não no fim.",
  },
  {
    number: "04",
    title: "Entrega e orientação",
    description:
      "Site no ar, funcionando no celular e no computador, com orientação para você usar sem depender de ninguém.",
  },
];

const differentials = [
  {
    title: "Fala a sua língua",
    description:
      "Nada de jargão para impressionar. Você entende o que está comprando, quanto custa e quando fica pronto.",
  },
  {
    title: "Feito para vender",
    description:
      "Site bonito que não traz cliente é enfeite. Cada página é pensada para o visitante pedir orçamento.",
  },
  {
    title: "Rápido e no celular",
    description:
      "A maioria dos clientes chega pelo telefone. Seu site abre rápido e funciona bem em qualquer tela.",
  },
  {
    title: "Palmas - TO, atendimento direto",
    description:
      "Você fala com quem faz, sem intermediário. Atendimento remoto para todo o Brasil.",
  },
];

const faqs = [
  {
    question: "Quanto custa um site?",
    answer:
      "Depende do tamanho: uma página de orçamento é diferente de um sistema com login. Por isso o orçamento é sob consulta, sem compromisso: você conta o que precisa e recebe o valor fechado antes de decidir. Os valores de referência dos serviços estão na página de serviços.",
  },
  {
    question: "Quanto tempo leva?",
    answer:
      "Site institucional e página de orçamento costumam ser rápidos. Sistema com login e dashboard leva mais, porque tem mais peças. O prazo é combinado na proposta, antes de começar.",
  },
  {
    question: "Eu preciso entender de tecnologia?",
    answer:
      "Não. Você cuida do seu negócio, a parte técnica é com a GuiTech. Na entrega, você recebe orientação simples para usar o site no dia a dia.",
  },
  {
    question: "O site funciona no celular?",
    answer:
      "Sim. Todo site é responsivo: funciona no celular, no tablet e no computador, com botão de WhatsApp para o cliente falar com você em um toque.",
  },
  {
    question: "Vocês fazem logo e artes?",
    answer:
      "Não. Este site é só para criação de sites e sistemas web. Logo e artes ficam com quem é especialista nisso.",
  },
  {
    question: "E se eu já tiver um site?",
    answer:
      "Dá para melhorar o que existe ou refazer do zero, conforme o estado dele. Na conversa inicial a gente avalia junto qual caminho vale mais a pena.",
  },
];

export default function HomePage() {
  const whatsappUrl = getWhatsAppUrl(
    "Olá! Quero um orçamento para criar um site para o meu negócio.",
  );

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <p className="eyebrow">Criação de sites · Palmas - TO</p>
            <h1>
              Sua empresa precisa de um site que <span>traz cliente.</span>
            </h1>
            <p className="hero-copy">
              A GuiTech Digital cria sites e sistemas web sob medida: site institucional,
              página de orçamento e sistema com login e dashboard. Tudo responsivo,
              funcionando no celular e no computador, com orçamento claro antes de começar.
            </p>
            <div className="hero-actions flex flex-wrap items-center gap-3.5">
              {whatsappUrl ? (
                <a
                  className="button button-primary"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Pedir orçamento no WhatsApp <span aria-hidden="true">→</span>
                </a>
              ) : null}
              <Link className="button button-outline" href="/orcamento">
                Solicitar pelo formulário <span aria-hidden="true">→</span>
              </Link>
            </div>
            <p className="hero-note">
              <span className="status-dot" aria-hidden="true" />
              Orçamento sem compromisso · Atendimento remoto para todo o Brasil
            </p>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="orbit" />
            <div className="tech-panel">
              <div className="panel-window">
                <span />
                <span />
                <span />
              </div>
              <p className="panel-label">GUItech / criação de sites</p>
              <p className="panel-title">Seu negócio na internet, do jeito certo.</p>
              <div className="panel-rule" />
              <div className="panel-rule short" />
              <span className="panel-chip">sites · sistemas · dashboard</span>
            </div>
          </div>
        </div>
      </section>

      <div className="trust-strip">
        <div className="container trust-items">
          <div className="trust-item">
            <span aria-hidden="true">01</span> Valor fechado antes de começar
          </div>
          <div className="trust-item">
            <span aria-hidden="true">02</span> Funciona no celular e no computador
          </div>
          <div className="trust-item">
            <span aria-hidden="true">03</span> Você fala com quem faz
          </div>
        </div>
      </div>

      <section className="section" id="sites">
        <div className="container">
          <SectionHeading
            eyebrow="O que a GuiTech cria"
            title="Site certo para o tamanho do seu negócio."
            description="Do primeiro site da empresa ao sistema completo com login. Você escolhe o tamanho, a GuiTech constrói."
          />
          <div className="service-grid">
            {siteServices.map((service) => (
              <ServiceCard key={service.number} service={service} />
            ))}
          </div>
          <div className="section-action">
            <Link className="text-link" href="/servicos#painel-de-orcamentos">
              Ver serviços e valores de referência <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-muted" id="projetos">
        <div className="container">
          <SectionHeading
            eyebrow="Projetos reais"
            title="Trabalho de verdade, sem inventar cliente."
            description="Projetos construídos pela GuiTech, que você pode abrir e conferir agora."
          />
          <div className="service-grid">
            {projects.map((project) => (
              <article className="service-card" key={project.name}>
                <div className="card-topline">
                  <span className="card-index">{project.kind}</span>
                  <span aria-hidden="true" className="card-arrow">
                    ↗
                  </span>
                </div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <ul className="check-list">
                  <li>{project.stack}</li>
                </ul>
                <a
                  className="text-link"
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.linkLabel} <span aria-hidden="true">→</span>
                </a>
              </article>
            ))}
          </div>
          <div className="section-action">
            <Link className="text-link" href="/portfolio">
              Ver o portfólio completo <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section" id="processo">
        <div className="container split-layout">
          <div className="split-copy">
            <p className="eyebrow">Como funciona</p>
            <h2 className="section-heading-title">Do primeiro oi ao site no ar, sem complicação.</h2>
            <p>
              Nada de pacote genérico nem preço escondido. Você sabe o que será feito, quanto
              custa e quando fica pronto, antes de assinar qualquer coisa.
            </p>
            <Link className="button button-outline" href="/orcamento">
              Começar a conversa <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="step-list">
            {steps.map((step) => (
              <article className="step-card" key={step.number}>
                <span className="step-number">{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <SectionHeading
            eyebrow="Por que a GuiTech"
            title="Direto, claro e focado no seu resultado."
          />
          <div className="content-grid">
            {differentials.map((item) => (
              <article className="content-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="perguntas">
        <div className="container">
          <SectionHeading
            eyebrow="Perguntas frequentes"
            title="O que todo mundo pergunta antes de fechar."
          />
          <div className="faq-list">
            {faqs.map((faq) => (
              <details className="faq-item" key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-panel">
            <div>
              <p className="eyebrow">Vamos tirar do papel?</p>
              <h2>Peça seu orçamento sem compromisso.</h2>
              <p>
                Conte o que seu negócio precisa e receba uma proposta clara, com valor e prazo
                fechados. WhatsApp {siteConfig.whatsappDisplay} ou pelo formulário.
              </p>
            </div>
            <div className="cta-actions">
              {whatsappUrl ? (
                <a
                  className="button button-primary"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chamar no WhatsApp <span aria-hidden="true">→</span>
                </a>
              ) : null}
              <Link className="button button-outline" href="/orcamento">
                Formulário de orçamento
              </Link>
            </div>
          </div>
          <p className="products-note">
            Da mesma casa: <strong>PortfolioForge</strong> e <strong>TestForge</strong>, ferramentas
            da GuiTech para quem cria sites. Pergunte no orçamento.
          </p>
        </div>
      </section>
    </>
  );
}
