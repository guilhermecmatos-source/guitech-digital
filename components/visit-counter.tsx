"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

// Contador de visitas próprio e privacy-friendly: um único aviso por
// pageview para o GuiTech Contas, só com a origem e o caminho da página
// (sem query string nem hash). Sem cookie, sem localStorage, sem
// identificador e sem analytics de terceiros. O servidor guarda só a
// contagem agregada e não guarda o IP cru. Por isso não há banner.
// Qualquer falha é silenciosa e nunca bloqueia a renderização.
const VISIT_ENDPOINT = "https://guitech-contas.onrender.com/metricas/visita";

function doNotTrackEnabled(): boolean {
  try {
    const nav = navigator as Navigator & {
      globalPrivacyControl?: boolean;
      msDoNotTrack?: string;
    };
    const win = window as Window & { doNotTrack?: string };
    const dnt = nav.doNotTrack ?? win.doNotTrack ?? nav.msDoNotTrack;
    return dnt === "1" || dnt === "yes" || nav.globalPrivacyControl === true;
  } catch {
    return true;
  }
}

export function VisitCounter() {
  const pathname = usePathname();
  // Guarda a última página contada para não duplicar no mesmo pageview
  // (ex.: efeito executado duas vezes em desenvolvimento). Ao navegar
  // para outra página e voltar, a visita é contada de novo.
  const lastCountedPage = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || lastCountedPage.current === pathname) {
      return;
    }
    if (doNotTrackEnabled()) {
      return;
    }
    lastCountedPage.current = pathname;

    // usePathname já vem sem query string e sem hash.
    const payload = JSON.stringify({ origem: "site", pagina: pathname });

    // Beacon via fetch com keepalive (sobrevive à troca de página) e
    // credentials "omit": nenhum cookie viaja junto. O sendBeacon não
    // serve aqui porque ele sempre manda credenciais.
    try {
      void fetch(VISIT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        credentials: "omit",
        keepalive: true,
        referrerPolicy: "no-referrer",
      }).catch(() => undefined);
    } catch {
      // Falha silenciosa: contar visita nunca pode quebrar a página.
    }
  }, [pathname]);

  return null;
}
