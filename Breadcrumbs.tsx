import Link from "next/link";
import { SITE } from "@/lib/site";
export default function Breadcrumbs({ items }: { items: { name: string; href: string }[] }) {
  const all = [{ name: "Inicio", href: "/" }, ...items];
  const ld = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: all.map((it, k) => ({ "@type": "ListItem", position: k + 1, name: it.name, item: SITE.url + it.href })) };
  return (
    <nav aria-label="Migas de pan" className="mb-4 text-sm text-slate-600">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      {all.map((it, k) => (<span key={it.href}>{k > 0 && " / "}{k < all.length - 1 ? <Link className="underline" href={it.href}>{it.name}</Link> : <span aria-current="page">{it.name}</span>}</span>))}
    </nav>
  );
}
