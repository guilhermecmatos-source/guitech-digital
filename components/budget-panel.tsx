"use client";

import Link from "next/link";
import { useState } from "react";
import { getWhatsAppUrl } from "@/lib/site";
import { serviceCategories } from "@/lib/commercial-catalog";

export function BudgetPanel() {
  const [activeCategory, setActiveCategory] = useState(serviceCategories[0].id);
  const category =
    serviceCategories.find((item) => item.id === activeCategory) ?? serviceCategories[0];

  return (
    <div className="budget-catalog">
      <div className="category-tabs" aria-label="Escolha uma categoria de serviço">
        {serviceCategories.map((item) => (
          <button
            aria-pressed={item.id === category.id}
            className={`category-tab${item.id === category.id ? " is-active" : ""}`}
            key={item.id}
            onClick={() => setActiveCategory(item.id)}
            type="button"
          >
            {item.name}
          </button>
        ))}
      </div>

      <section
        aria-label={category.name}
        className="budget-category-panel"
        id={`panel-${category.id}`}
      >
        <div className="catalog-heading">
          <div>
            <p className="eyebrow">Painel de Orçamentos</p>
            <h3>{category.name}</h3>
          </div>
          <p>{category.description}</p>
        </div>

        <div className="quote-service-grid">
          {category.services.map((service) => {
            const whatsappMessage = [
              `Olá! Gostaria de solicitar um orçamento para: ${service.name}.`,
              `Categoria: ${category.name}.`,
              `Valor de referência: ${service.price}.`,
            ].join(" ");
            const whatsappHref = getWhatsAppUrl(whatsappMessage);

            return (
              <article className="quote-service-card" key={service.id}>
                <div className="quote-service-topline">
                  <span className="quote-service-category">{category.name}</span>
                  {service.modality ? (
                    <span className="modality-badge">{service.modality}</span>
                  ) : null}
                </div>
                <h4>{service.name}</h4>
                <p className="quote-service-description">{service.description}</p>
                <p className="quote-service-price">{service.price}</p>
                <div className="quote-service-actions">
                  <Link
                    className="button button-primary button-small"
                    href={{
                      pathname: "/orcamento",
                      query: { category: category.id, service: service.id },
                    }}
                  >
                    Solicitar orçamento
                  </Link>
                  {whatsappHref ? (
                    <a
                      className="text-link"
                      href={whatsappHref}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      Pedir pelo WhatsApp <span aria-hidden="true">↗</span>
                    </a>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
        <p className="catalog-note">
          Valores de referência comercial inicial. O preço final e o escopo são confirmados após
          entender a necessidade.
        </p>
      </section>
    </div>
  );
}
