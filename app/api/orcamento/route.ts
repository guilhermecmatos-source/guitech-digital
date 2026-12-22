import { NextResponse } from "next/server";
import { getCanonicalSiteOrigin } from "@/lib/site-origin";
import { findSiteTypeOption, siteTypeForService } from "@/lib/commercial-catalog";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 10_000;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type BudgetRequest = {
  name: string;
  contact: string;
  email: string;
  siteType: string;
  siteTypeName: string;
  description: string;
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

function validateRequest(value: unknown): BudgetRequest | { error: string } {
  if (!isRecord(value)) return { error: "Confira os campos e tente novamente." };

  const { name, contact, email, siteType, service, description } = value;
  if (
    typeof name !== "string" ||
    typeof contact !== "string" ||
    typeof description !== "string" ||
    (email !== undefined && typeof email !== "string") ||
    (siteType !== undefined && typeof siteType !== "string") ||
    (service !== undefined && typeof service !== "string")
  ) {
    return { error: "Confira os campos e tente novamente." };
  }

  // Aceita o formato novo (siteType) e links antigos (service).
  const option =
    findSiteTypeOption(typeof siteType === "string" ? siteType : "") ??
    findSiteTypeOption(siteTypeForService(typeof service === "string" ? service : "") ?? "");
  if (!option) {
    return { error: "Escolha que tipo de site você quer. Se não souber, marque a última opção." };
  }

  const cleaned = {
    name: name.trim(),
    contact: contact.trim(),
    email: typeof email === "string" ? email.trim() : "",
    siteType: option.id,
    siteTypeName: option.name,
    description: description.trim(),
  };

  if (cleaned.name.length < 2 || cleaned.name.length > 100) {
    return { error: "Escreva seu nome para a gente saber como te chamar." };
  }
  if (
    cleaned.contact.replace(/\D/g, "").length < 10 ||
    cleaned.contact.length > 30 ||
    /[\r\n]/.test(cleaned.contact)
  ) {
    return {
      error:
        "Confira o WhatsApp: coloque o DDD e o número completo, por exemplo (63) 99999-9999.",
    };
  }
  if (cleaned.email.length > 160 || (cleaned.email !== "" && !emailPattern.test(cleaned.email))) {
    return { error: "Confira o e-mail digitado ou deixe esse campo em branco." };
  }
  if (cleaned.description.length < 10 || cleaned.description.length > 2000) {
    return { error: "Conte um pouquinho do que você precisa, com suas palavras mesmo." };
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
  if ("error" in budget) {
    return NextResponse.json({ message: budget.error }, { status: 400 });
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

  const emailText = [
    "Novo pedido de orçamento - GuiTech Digital",
    "",
    `Nome: ${budget.name}`,
    `WhatsApp: ${budget.contact}`,
    `E-mail: ${budget.email || "Não informado"}`,
    `Tipo de site: ${budget.siteTypeName}`,
    "",
    "O que a pessoa precisa:",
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
        subject: `Pedido de orçamento: ${budget.siteTypeName}`,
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
    { message: "Pedido enviado! A GuiTech responde pelo WhatsApp que você informou. Obrigado pelo contato." },
    { status: 200 },
  );
}
