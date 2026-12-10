"use client";
import { useEffect, useState } from "react";
import Script from "next/script";
import { SITE } from "@/lib/site";
// Básico: AdSense solo se carga tras aceptar. Para cumplir TCF/Consent Mode v2 en la UE
// usa además un CMP certificado por Google (p. ej. Mensajes de privacidad de AdSense).
export default function ConsentBanner() {
  const [state, setState] = useState<"unknown" | "yes" | "no">("unknown");
  useEffect(() => { const v = localStorage.getItem("cc-consent"); if (v === "yes" || v === "no") setState(v); }, []);
  const set = (v: "yes" | "no") => { localStorage.setItem("cc-consent", v); setState(v); };
  return (
    <>
      {state === "yes" && SITE.adsClient && (
        <Script async strategy="afterInteractive" crossOrigin="anonymous" src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${SITE.adsClient}`} />
      )}
      {state === "unknown" && (
        <div role="dialog" aria-label="Cookies" className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white p-4 shadow-lg">
          <div className="mx-auto flex max-w-5xl flex-col gap-3 sm:flex-row sm:items-center">
            <p className="text-sm">Usamos cookies para mostrar publicidad y medir el uso. Puedes aceptarlas o rechazarlas; ver <a className="underline" href="/cookies">política de cookies</a>.</p>
            <div className="flex gap-2">
              <button onClick={() => set("no")} className="rounded border border-ink px-4 py-2 text-sm font-semibold">Rechazar</button>
              <button onClick={() => set("yes")} className="rounded bg-teal px-4 py-2 text-sm font-semibold text-white hover:bg-teal-dark">Aceptar</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
