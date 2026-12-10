"use client";
import { useMemo, useState } from "react";
const eur = (n: number) => n.toLocaleString("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 2 });
export function payment(c: number, annualRate: number, years: number) {
  const n = Math.round(years * 12); if (c <= 0 || n <= 0) return 0;
  const i = annualRate / 100 / 12; return i === 0 ? c / n : (c * i) / (1 - Math.pow(1 + i, -n));
}
function Field({ id, label, value, set, step, suffix }: { id: string; label: string; value: number; set: (n: number) => void; step: number; suffix: string }) {
  return (
    <label htmlFor={id} className="block text-sm font-semibold">{label}
      <div className="mt-1 flex items-center rounded border border-line bg-white focus-within:ring-2 focus-within:ring-teal">
        <input id={id} type="number" inputMode="decimal" min={0} step={step} value={Number.isFinite(value) ? value : 0} onChange={(e) => set(parseFloat(e.target.value) || 0)} className="w-full rounded bg-transparent px-3 py-2 text-lg outline-none" />
        <span className="pr-3 text-slate-500">{suffix}</span>
      </div>
    </label>
  );
}
export default function LoanCalculator({ amount, rate, years }: { amount: number; rate: number; years: number }) {
  const [c, setC] = useState(amount), [r, setR] = useState(rate), [y, setY] = useState(years);
  const { m, total, interest } = useMemo(() => { const m = payment(c, r, y); const total = m * Math.round(y * 12); return { m, total, interest: total - c }; }, [c, r, y]);
  return (
    <div className="grid gap-6 rounded-xl border border-line bg-white p-5 md:grid-cols-2">
      <div className="space-y-4">
        <Field id="c" label="Importe" value={c} set={setC} step={1000} suffix="€" />
        <Field id="r" label="Interés nominal anual (TIN)" value={r} set={setR} step={0.1} suffix="%" />
        <Field id="y" label="Plazo" value={y} set={setY} step={1} suffix="años" />
      </div>
      <div className="flex flex-col justify-center rounded-lg bg-ink p-5 text-white" aria-live="polite">
        <p className="text-sm text-slate-300">Cuota mensual</p>
        <p className="text-4xl font-extrabold">{eur(m)}</p>
        <dl className="mt-4 space-y-1 text-sm">
          <div className="flex justify-between"><dt className="text-slate-300">Intereses totales</dt><dd className="font-bold">{eur(interest)}</dd></div>
          <div className="flex justify-between"><dt className="text-slate-300">Total a devolver</dt><dd className="font-bold">{eur(total)}</dd></div>
        </dl>
        <p className="mt-3 text-xs text-slate-400">Estimación con cuota constante. No incluye seguros, comisiones ni gastos.</p>
      </div>
    </div>
  );
}
