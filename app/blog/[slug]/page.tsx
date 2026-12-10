import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTICLES } from "@/lib/articles";
import { SITE } from "@/lib/site";
import Breadcrumbs from "@/components/Breadcrumbs";
import AdSlot from "@/components/AdSlot";
export const dynamicParams = false;
export function generateStaticParams() { return ARTICLES.map((a) => ({ slug: a.slug })); }
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const a = ARTICLES.find((x) => x.slug === params.slug); if (!a) return {};
  return { title: a.title, description: a.description, alternates: { canonical: `/blog/${a.slug}` }, openGraph: { type: "article", title: a.title, description: a.description } };
}
export default function Article({ params }: { params: { slug: string } }) {
  const a = ARTICLES.find((x) => x.slug === params.slug); if (!a) notFound();
  const ld = { "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.description, datePublished: a.date, dateModified: a.date, inLanguage: "es", publisher: { "@type": "Organization", name: SITE.name }, mainEntityOfPage: `${SITE.url}/blog/${a.slug}` };
  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Breadcrumbs items={[{ name: "Guías", href: "/blog" }, { name: a.title, href: `/blog/${a.slug}` }]} />
      <h1 className="mb-2 max-w-3xl text-3xl font-extrabold tracking-tight">{a.title}</h1>
      <p className="mb-6 text-sm text-slate-500">Actualizado el {new Date(a.date).toLocaleDateString("es-ES", { dateStyle: "long" })}</p>
      <div className="prose-cc">
        {a.blocks.map((b, k) => (
          <section key={k}>
            {b.h2 && <h2>{b.h2}</h2>}
            {b.p?.map((t, j) => <p key={j}>{t}</p>)}
            {b.ul && <ul>{b.ul.map((t, j) => <li key={j}>{t}</li>)}</ul>}
            {k === 1 && <AdSlot slot={SITE.slotArticle} minHeight={250} />}
          </section>
        ))}
      </div>
      <p className="mt-8"><Link className="font-bold underline" href="/calculadoras/hipoteca">Prueba la calculadora de hipoteca</Link></p>
      <h2 className="mt-8 text-lg font-extrabold">Sigue leyendo</h2>
      <ul>{a.related.map((s) => { const r = ARTICLES.find((x) => x.slug === s); return r ? <li key={s}><Link className="underline" href={`/blog/${s}`}>{r.title}</Link></li> : null; })}</ul>
    </article>
  );
}
