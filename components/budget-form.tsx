"use client";

import { FormEvent, useRef, useState } from "react";
import Link from "next/link";
import {
  findSiteTypeOption,
  siteTypeOptions,
  type SiteTypeId,
} from "@/lib/commercial-catalog";

type FormState = {
  name: string;
  contact: string;
  email: string;
  siteType: SiteTypeId | "";
  description: string;
  website: string;
};

const emptyForm: FormState = {
  name: "",
  contact: "",
  email: "",
  siteType: "",
  description: "",
  website: "",
};

type BudgetFormProps = {
  initialSiteType?: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(form: FormState): { field: string; message: string } | null {
  if (form.name.trim().length < 2) {
    return { field: "name", message: "Escreva seu nome para a gente saber como te chamar." };
  }
  if (form.contact.replace(/\D/g, "").length < 10) {
    return {
      field: "contact",
      message: "Confira o WhatsApp: coloque o DDD e o número completo, por exemplo (63) 99999-9999.",
    };
  }
  if (form.email.trim() !== "" && !emailPattern.test(form.email.trim())) {
    return {
      field: "email",
      message: "Confira o e-mail digitado ou deixe esse campo em branco.",
    };
  }
  if (!findSiteTypeOption(form.siteType)) {
    return {
      field: "site-type-institucional",
      message: "Escolha que tipo de site você quer. Se não souber, marque a última opção.",
    };
  }
  if (form.description.trim().length < 10) {
    return {
      field: "description",
      message: "Conte um pouquinho do que você precisa, com suas palavras mesmo.",
    };
  }
  return null;
}

export function BudgetForm({ initialSiteType = "" }: BudgetFormProps) {
  const [form, setForm] = useState<FormState>({
    ...emptyForm,
    siteType: findSiteTypeOption(initialSiteType)?.id ?? "",
  });
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error" | "">("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setMessageType("");

    const problem = validateForm(form);
    if (problem) {
      setMessage(problem.message);
      setMessageType("error");
      formRef.current
        ?.querySelector<HTMLElement>(`#${problem.field}`)
        ?.focus();
      return;
    }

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
      setMessage(result.message ?? "Pedido enviado. Obrigado pelo contato.");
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
    <form className="budget-form" noValidate onSubmit={handleSubmit} ref={formRef}>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">Seu nome</label>
          <input
            autoComplete="name"
            id="name"
            maxLength={100}
            name="name"
            onChange={(event) =>
              setForm((current) => ({ ...current, name: event.target.value }))
            }
            placeholder="Como podemos chamar você?"
            value={form.name}
          />
        </div>
        <div className="field">
          <label htmlFor="contact">Seu WhatsApp</label>
          <input
            autoComplete="tel"
            id="contact"
            inputMode="tel"
            maxLength={30}
            name="contact"
            onChange={(event) =>
              setForm((current) => ({ ...current, contact: event.target.value }))
            }
            placeholder="(63) 99999-9999"
            type="tel"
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
      <fieldset className="field site-type-field">
        <legend>Que tipo de site você quer?</legend>
        <div className="site-type-options">
          {siteTypeOptions.map((option) => (
            <label
              className={`site-type-option${form.siteType === option.id ? " is-selected" : ""}`}
              htmlFor={`site-type-${option.id}`}
              key={option.id}
            >
              <input
                checked={form.siteType === option.id}
                id={`site-type-${option.id}`}
                name="siteType"
                onChange={() =>
                  setForm((current) => ({ ...current, siteType: option.id }))
                }
                type="radio"
                value={option.id}
              />
              <span>
                <strong>{option.name}</strong>
                <small>{option.description}</small>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="field">
        <label htmlFor="description">Conte um pouco sobre o que você precisa</label>
        <textarea
          id="description"
          maxLength={2000}
          name="description"
          onChange={(event) =>
            setForm((current) => ({ ...current, description: event.target.value }))
          }
          placeholder="Ex.: tenho uma loja de roupas em Palmas e quero um site para mostrar os produtos e receber pedidos pelo WhatsApp."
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
        Seus dados são usados só para responder a este pedido; o site não os grava em banco
        próprio. Consulte o <Link href="/privacidade">aviso de privacidade</Link>.
      </p>
      {message ? (
        <p className={`form-message ${messageType}`} role="status" aria-live="polite">
          {message}
        </p>
      ) : null}
      <button className="button button-primary" disabled={isSubmitting} type="submit">
        {isSubmitting ? "Enviando..." : "Pedir orçamento"}
        {!isSubmitting ? <span aria-hidden="true">→</span> : null}
      </button>
    </form>
  );
}
