"use client";
import { useEffect } from "react";
import { SITE } from "@/lib/site";
declare global { interface Window { adsbygoogle?: unknown[] } }
export default function AdSlot({ slot, minHeight = 280, label = "Publicidad" }: { slot: string; minHeight?: number; label?: string }) {
  useEffect(() => { try { if (SITE.adsClient && slot) (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch {} }, [slot]);
  return (
    <aside aria-label={label} className="my-8 rounded border border-dashed border-line bg-white/60 p-2 text-center" style={{ minHeight }}>
      <p className="mb-1 text-xs text-slate-500">{label}</p>
      {SITE.adsClient && slot ? (
        <ins className="adsbygoogle block" style={{ display: "block", minHeight: minHeight - 24 }} data-ad-client={SITE.adsClient} data-ad-slot={slot} data-ad-format="auto" data-full-width-responsive="true" />
      ) : null}
    </aside>
  );
}
