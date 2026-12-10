import type { Metadata } from "next";
import Link from "next/link";
import { Manrope } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";
import ConsentBanner from "@/components/ConsentBanner";
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name}: ${SITE.tagline}`, template: `%s | ${SITE.name}` },
  description: "Calcula tu cuota de hipoteca o préstamo y entiende TIN, TAE y comisiones con guías claras y actualizadas.",
  alternates: { canonical: "/" },
  openGraph: { siteName: SITE.name, locale: "es_ES", type: "website" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={manrope.variable}>
      <body className="font-sans">
        <header className="border-b border-line bg-white">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
            <Link href="/" className="text-xl font-extrabold tracking-tight">Calcula<span className="text-teal">Claro</span></Link>
            <nav className="flex gap-5 text-sm font-semibold"><Link href="/calculadoras/hipoteca">Hipoteca</Link><Link href="/calculadoras/prestamo">Préstamo</Link><Link href="/blog">Guías</Link></nav>
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
        <footer className="mt-12 border-t border-line bg-white py-6 text-sm">
          <div className="mx-auto flex max-w-5xl flex-wrap gap-4 px-4">
            <Link href="/privacidad">Privacidad</Link><Link href="/cookies">Cookies</Link><Link href="/aviso-legal">Aviso legal</Link><Link href="/contacto">Contacto</Link>
            <span className="text-slate-500">Contenido informativo; no es asesoramiento financiero.</span>
          </div>
        </footer>
        <ConsentBanner />
      </body>
    </html>
  );
}
