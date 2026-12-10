"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import {
  findCommercialService,
  serviceCategories,
} from "@/lib/commercial-catalog";

type FormState = {
  name: string;
  contact: string;
  email: string;
  category: string;
  service: string;
  modality: string;
  description: string;
  website: string;
};

const emptyForm: FormState = {
  name: "",
  contact: "",
  email: "",
  category: "",
  service: "",
  modality: "",
  description: "",
  website: "",
};

type BudgetFormProps = {
  initialCategory?: string;
  initialService?: string;
};

export function BudgetForm({
  initialCategory = "",
  initialService = "",
}: BudgetFormProps) {
  const initialSelection = findCommercialService(initialService);
  const [form, setForm] = useState<FormState>({
    ...emptyForm,
    category:
      initialSelection?.category.id ??
      (serviceCategories.some((category) => category.id === initialCategory)
        ? initialCategory
        : ""),
    service:
      initialSelection?.category.id === initialCategory || !initialCategory
        ? initialSelection?.service.id ?? ""
        : "",
  });
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error" | "">("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const selectedCategory = serviceCategories.find(
    (category) => category.id === form.category,
  );
  const selectedService = selectedCategory?.services.find(
    (service) => service.id === form.service,
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setMessageType("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/orcamento", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result: { message?: string } = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Não foi possível enviar sua solicitação.");
      }

      setForm(emptyForm);
      setMessage(result.message ?? "Solicitação enviada. Obrigado pelo contato.");
      setMessageType("success");
    } catch (error) {
      setMessage(
        error instanceof Error && error.name === "Error"
          ? error.message
          : "Não foi possível conectar. Confira sua conexão e tente novamente.",
      );
      setMessageType("error");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="budget-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">Nome completo</label>
          <input
            autoComplete="name"
            id="name"
            maxLength={100}
            name="name"
            onChange={(event) =>
              setForm((current) => ({ ...current, name: event.target.value }))
            }
            placeholder="Como podemos chamar você?"
            required
            value={form.name}
          />
        </div>
        <div className="field">
          <label htmlFor="contact">WhatsApp ou telefone</label>
          <input
            autoComplete="tel"
            id="contact"
            maxLength={160}
            name="contact"
            onChange={(event) =>
              setForm((current) => ({ ...current, contact: event.target.value }))
            }
            placeholder="(00) 00000-0000"
            required
            value={form.contact}
          />
        </div>
      </div>
      <div className="field">
        <label htmlFor="email">E-mail (opcional)</label>
        <input
          autoComplete="email"
          id="email"
          maxLength={160}
          name="email"
          onChange={(event) =>
            setForm((current) => ({ ...current, email: event.target.value }))
          }
          placeholder="voce@exemplo.com"
          type="email"
          value={form.email}
        />
      </div>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="category">Categoria do serviço</label>
          <select
            id="category"
            name="category"
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                category: event.target.value,
                service: "",
              }))
            }
            required
            value={form.category}
          >
            <option value="" disabled>
              Selecione uma categoria
            </option>
            {serviceCategories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="service">Serviço desejado</label>
          <select
            id="service"
            name="service"
            onChange={(event) =>
              setForm((current) => ({ ...current, service: event.target.value }))
            }
            required
            value={form.service}
          >
            <option value="" disabled>
              Selecione um serviço
            </option>
            {selectedCategory?.services.map((service) => (
              <option key={service.id} value={service.id}>
                {service.name} — {service.price}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="modality">Preferência de atendimento (opcional)</label>
        <select
          id="modality"
          name="modality"
          onChange={(event) =>
            setForm((current) => ({ ...current, modality: event.target.value }))
          }
          value={form.modality}
        >
          <option value="">Não informar</option>
          <option value="remoto">Remoto</option>
          <option value="presencial">Presencial</option>
          <option value="indiferente">Sem preferência</option>
        </select>
        <span className="field-hint">
          A modalidade e a disponibilidade são confirmadas após avaliar o serviço.
          {selectedService?.modality ? ` ${selectedService.modality} disponível para este serviço.` : ""}
        </span>
      </div>
      <div className="field">
        <label htmlFor="description">Conte um pouco sobre o que precisa</label>
        <textarea
          id="description"
          maxLength={2000}
          minLength={20}
          name="description"
          onChange={(event) =>
            setForm((current) => ({ ...current, description: event.target.value }))
          }
          placeholder="Descreva sua necessidade (de 20 a 2.000 caracteres)."
          required
          rows={5}
          value={form.description}
        />
      </div>
      <div className="honeypot-field" aria-hidden="true">
        <label htmlFor="website">Deixe este campo em branco</label>
        <input
          autoComplete="off"
          id="website"
          name="website"
          onChange={(event) =>
            setForm((current) => ({ ...current, website: event.target.value }))
          }
          tabIndex={-1}
          value={form.website}
        />
      </div>
      <p className="form-privacy">
        Os dados serão encaminhados por e-mail para responder à solicitação; o site não os
        grava em banco próprio. Consulte o <Link href="/privacidade">aviso de privacidade</Link>.
      </p>
      {message ? (
        <p className={`form-message ${messageType}`} role="status" aria-live="polite">
          {message}
        </p>
      ) : null}
      <button className="button button-primary" disabled={isSubmitting} type="submit">
        {isSubmitting ? "Enviando..." : "Enviar solicitação"}
        {!isSubmitting ? <span aria-hidden="true">→</span> : null}
      </button>
    </form>
  );
}
