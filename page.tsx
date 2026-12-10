import Link from "next/link";
import LoanCalculator from "@/components/LoanCalculator";
import AdSlot from "@/components/AdSlot";
import { ARTICLES } from "@/lib/articles";
import { CALCS, SITE } from "@/lib/site";
export default function Home() {
  const c = CALCS[0];
  return (
    <>
      <h1 className="mb-2 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">¿Cuánto pagarás al mes por tu hipoteca?</h1>
      <p className="mb-6 max-w-xl text-slate-600">Cambia los números y mira el resultado al instante.</p>
      <LoanCalculator amount={c.amount} rate={c.rate} years={c.years} />
      <AdSlot slot={SITE.slotTop} />
      <h2 className="mb-3 mt-8 text-xl font-extrabold">Más calculadoras</h2>
      <ul className="grid gap-3 sm:grid-cols-2">{CALCS.map((x) => (<li key={x.slug}><Link href={`/calculadoras/${x.slug}`} className="block rounded-lg border border-line bg-white p-4 hover:border-teal"><strong>{x.title}</strong><span className="block text-sm text-slate-600">{x.desc}</span></Link></li>))}</ul>
      <h2 className="mb-3 mt-8 text-xl font-extrabold">Guías recientes</h2>
      <ul className="space-y-2">{ARTICLES.map((a) => (<li key={a.slug}><Link className="font-semibold underline" href={`/blog/${a.slug}`}>{a.title}</Link></li>))}</ul>
    </>
  );
}
