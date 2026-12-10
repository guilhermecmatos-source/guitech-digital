import { NextResponse } from "next/server";
import { getCanonicalSiteOrigin } from "@/lib/site-origin";
import { findCommercialService } from "@/lib/commercial-catalog";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 10_000;
const legacyServices: Record<string, { category: string; name: string }> = {
  suporte: { category: "Serviço não especificado", name: "Suporte e manutenção" },
  computadores: {
    category: "Serviço não especificado",
    name: "Computadores e dispositivos",
  },
  redes: { category: "Serviço não especificado", name: "Redes e conectividade" },
  empresas: { category: "Serviço não especificado", name: "Soluções para empresas" },
  outro: { category: "Serviço não especificado", name: "Outro assunto" },
};
const allowedModalities = new Set(["", "remoto", "presencial", "indiferente"]);
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const allowedLegacyServices = new Set([
  "suporte",
  "computadores",
  "redes",
  "empresas",
  "outro",
]);

type BudgetRequest = {
  name: string;
  contact: string;
  email: string;
  service: string;
  description: string;
  category: string;
  modality: string;
};

async function readRequestBody(request: Request): Promise<unknown> {
  const reader = request.body?.getReader();

  if (!reader) {
    throw new Error("empty_body");
  }

  const decoder = new TextDecoder();
  let body = "";
  let size = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    size += value.byteLength;
    if (size > MAX_BODY_BYTES) {
      await reader.cancel();
      throw new Error("body_too_large");
    }
    body += decoder.decode(value, { stream: true });
  }

  body += decoder.decode();
  return JSON.parse(body);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function validateRequest(value: unknown): BudgetRequest | null {
  if (!isRecord(value)) return null;

  const { name, contact, email, service, description, category, modality } = value;
  if (
    typeof name !== "string" ||
    typeof contact !== "string" ||
    typeof service !== "string" ||
    typeof description !== "string" ||
    (email !== undefined && typeof email !== "string") ||
    (category !== undefined && typeof category !== "string") ||
    (modality !== undefined && typeof modality !== "string")
  ) {
    return null;
  }

  const selectedService = findCommercialService(service);
  const legacyService = allowedLegacyServices.has(service) ? legacyServices[service] : null;
  if ((!selectedService && !legacyService) || !allowedModalities.has(String(modality ?? ""))) {
    return null;
  }
  if (selectedService && category !== undefined && category !== selectedService.category.id) {
    return null;
  }
  if (legacyService && category !== undefined) return null;

  const cleaned = {
    name: name.trim(),
    contact: contact.trim(),
    email: typeof email === "string" ? email.trim() : "",
    service,
    description: description.trim(),
    category: selectedService?.category.name ?? legacyService?.category ?? "",
    modality: String(modality ?? ""),
  };

  if (
    cleaned.name.length < 2 ||
    cleaned.name.length > 100 ||
    cleaned.contact.length < 5 ||
    cleaned.contact.length > 160 ||
    cleaned.description.length < 20 ||
    cleaned.description.length > 2000 ||
    /[\r\n]/.test(cleaned.contact) ||
    cleaned.email.length > 160 ||
    (cleaned.email !== "" && !emailPattern.test(cleaned.email))
  ) {
    return null;
  }

  if (cleaned.modality !== "" && cleaned.modality !== "indiferente" && !selectedService) {
    return null;
  }

  return cleaned;
}

export async function POST(request: Request) {
  const canonicalOrigin = getCanonicalSiteOrigin();
  if (!canonicalOrigin) {
    console.error("Quote form configuration check failed.", {
      check: process.env.SITE_ORIGIN?.trim()
        ? "site_origin_invalid"
        : process.env.URL?.trim()
          ? "netlify_url_invalid"
          : "origin_configuration_missing",
    });
    return NextResponse.json(
      { message: "O formulário ainda não está configurado para receber solicitações." },
      { status: 503 },
    );
  }

  const origin = request.headers.get("origin");
  if (!origin || origin !== canonicalOrigin) {
    return NextResponse.json({ message: "Origem da solicitação não permitida." }, { status: 403 });
  }

  const contentType = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (contentType !== "application/json") {
    return NextResponse.json({ message: "Tipo de conteúdo não permitido." }, { status: 415 });
  }

  let body: unknown;

  try {
    body = await readRequestBody(request);
  } catch (error) {
    const tooLarge = error instanceof Error && error.message === "body_too_large";
    return NextResponse.json(
      { message: tooLarge ? "A solicitação excede o limite permitido." : "Dados inválidos." },
      { status: tooLarge ? 413 : 400 },
    );
  }

  if (
    isRecord(body) &&
    body.website !== undefined &&
    (typeof body.website !== "string" || body.website.trim() !== "")
  ) {
    return NextResponse.json({ message: "Dados inválidos." }, { status: 400 });
  }

  const budget = validateRequest(body);
  if (!budget) {
    return NextResponse.json(
      { message: "Revise os campos e tente novamente." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const destination = process.env.ORCAMENTO_EMAIL_DESTINO?.trim();
  const sender = process.env.ORCAMENTO_EMAIL_ORIGEM?.trim();
  const missingEmailConfiguration = [
    ["RESEND_API_KEY", apiKey],
    ["ORCAMENTO_EMAIL_DESTINO", destination],
    ["ORCAMENTO_EMAIL_ORIGEM", sender],
  ]
    .filter(([, value]) => !value?.trim())
    .map(([name]) => name);

  if (missingEmailConfiguration.length > 0) {
    console.error("Quote form configuration check failed.", {
      check: "resend_environment",
      missingVariables: missingEmailConfiguration,
    });
    return NextResponse.json(
      {
        message:
          "O formulário ainda não está conectado para receber solicitações. Entre em contato mais tarde.",
      },
      { status: 503 },
    );
  }

  const commercialService = findCommercialService(budget.service);
  const serviceName = commercialService?.service.name ?? legacyServices[budget.service].name;
  const categoryName = commercialService?.category.name ?? budget.category;
  const modalityName =
    budget.modality === "remoto"
      ? "Remoto"
      : budget.modality === "presencial"
        ? "Presencial"
        : budget.modality === "indiferente"
          ? "Sem preferência; confirmar disponibilidade"
          : "Não informada";
  const emailText = [
    "Novo pedido de orçamento - GuiTech Digital",
    "",
    `Nome: ${budget.name}`,
    `WhatsApp ou telefone: ${budget.contact}`,
    `E-mail: ${budget.email || "Não informado"}`,
    `Categoria: ${categoryName}`,
    `Serviço: ${serviceName}`,
    `Preferência de atendimento: ${modalityName}`,
    "",
    "Descrição:",
    budget.description,
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: sender,
        to: [destination],
        ...(budget.email
          ? { reply_to: budget.email }
          : emailPattern.test(budget.contact)
            ? { reply_to: budget.contact }
            : {}),
        subject: `Pedido de orçamento: ${serviceName}`,
        text: emailText,
      }),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("Quote form delivery failed.", {
        check: "resend_api",
        status: response.status,
      });
      return NextResponse.json(
        { message: "Não foi possível enviar sua solicitação agora. Tente novamente mais tarde." },
        { status: 502 },
      );
    }
  } catch (error) {
    console.error("Quote form delivery request failed.", {
      check: "resend_request",
      reason: error instanceof Error && error.name === "TimeoutError" ? "timeout" : "request_error",
    });
    return NextResponse.json(
      { message: "Não foi possível enviar sua solicitação agora. Tente novamente mais tarde." },
      { status: 502 },
    );
  }

  return NextResponse.json(
    { message: "Solicitação enviada. Obrigado pelo contato." },
    { status: 200 },
  );
}
