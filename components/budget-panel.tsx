import Link from "next/link";
import { getWhatsAppUrl } from "@/lib/site";
import { serviceCategories, siteTypeForService } from "@/lib/commercial-catalog";

export function BudgetPanel() {
  const category = serviceCategories[0];

  return (
    <div className="budget-catalog">
      <section aria-label="Tipos de site e valores de referência" className="budget-category-panel">
        <div className="catalog-heading">
          <div>
            <p className="eyebrow">Painel de Orçamentos</p>
            <h3>Que tipo de site você quer?</h3>
          </div>
          <p>{category.description}</p>
        </div>

        <div className="quote-service-grid">
          {category.services.map((service) => {
            const whatsappMessage = [
              `Olá! Gostaria de solicitar um orçamento para: ${service.name}.`,
              `Valor de referência: ${service.price}.`,
            ].join(" ");
            const whatsappHref = getWhatsAppUrl(whatsappMessage);

            return (
              <article className="quote-service-card" key={service.id}>
                <h4>{service.name}</h4>
                <p className="quote-service-description">{service.description}</p>
                <p className="quote-service-price">{service.price}</p>
                <div className="quote-service-actions">
                  <Link
                    className="button button-primary button-small"
                    href={{
                      pathname: "/orcamento",
                      query: { tipo: siteTypeForService(service.id) ?? "nao-sei" },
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
          Valores de referência inicial. O preço final é fechado na proposta, depois de
          entender o que você precisa — sem surpresa.
        </p>
      </section>
    </div>
  );
}
