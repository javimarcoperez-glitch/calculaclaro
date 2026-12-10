import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LoanCalculator from "@/components/LoanCalculator";
import Breadcrumbs from "@/components/Breadcrumbs";
import AdSlot from "@/components/AdSlot";
import { CALCS, SITE } from "@/lib/site";
export const dynamicParams = false;
export function generateStaticParams() { return CALCS.map((c) => ({ slug: c.slug })); }
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const c = CALCS.find((x) => x.slug === params.slug); if (!c) return {};
  return { title: c.title, description: c.desc, alternates: { canonical: `/calculadoras/${c.slug}` } };
}
export default function Page({ params }: { params: { slug: string } }) {
  const c = CALCS.find((x) => x.slug === params.slug); if (!c) notFound();
  return (
    <>
      <Breadcrumbs items={[{ name: c.title, href: `/calculadoras/${c.slug}` }]} />
      <h1 className="mb-2 text-3xl font-extrabold tracking-tight">{c.title}</h1>
      <p className="mb-6 max-w-xl text-slate-600">{c.desc}</p>
      <LoanCalculator amount={c.amount} rate={c.rate} years={c.years} />
      <AdSlot slot={SITE.slotTop} />
    </>
  );
}
