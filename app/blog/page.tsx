import type { Metadata } from "next";
import Link from "next/link";
import { ARTICLES } from "@/lib/articles";
export const metadata: Metadata = { title: "Guías", description: "Guías prácticas sobre hipotecas, préstamos y finanzas personales.", alternates: { canonical: "/blog" } };
export default function Blog() {
  return (<><h1 className="mb-6 text-3xl font-extrabold">Guías</h1><ul className="space-y-4">{ARTICLES.map((a) => (<li key={a.slug}><Link href={`/blog/${a.slug}`} className="text-lg font-bold underline">{a.title}</Link><p className="text-slate-600">{a.description}</p></li>))}</ul></>);
}
