import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE } from "@/lib/site";
const T = "COMPLETA ESTOS DATOS ANTES DE PUBLICAR";
const PAGES: Record<string, { title: string; text: string[] }> = {
  privacidad: { title: "Política de privacidad", text: [`Responsable: Javi Marco Perez (NIF: 26276131B). Email de contacto: javimarcoperez@gmail.com.`, "Esta web no exige registro. Se pueden tratar datos técnicos (IP, navegador) y, si aceptas las cookies, datos de publicidad por parte de Google AdSense y sus socios.", "Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo al email indicado, y reclamar ante la Agencia Española de Protección de Datos."] },
  cookies: { title: "Política de cookies", text: ["Usamos cookies técnicas (guardar tu elección de consentimiento) y, solo si las aceptas, cookies publicitarias de Google y terceros.", "Puedes borrar la elección en los ajustes de tu navegador y la web te volverá a preguntar."] },
  "aviso-legal": { title: "Aviso legal", text: [`Titular: Javi Marco Perez. NIF: 26276131B. Domicilio: Calle Cuartel 26, Zaragoza. Email: javimarcoperez@gmail.com.`, "Los contenidos y calculadoras son informativos y no constituyen asesoramiento financiero. Los resultados son estimaciones."] },
  contacto: { title: "Contacto", text: [`Escríbenos a javimarcoperez@gmail.com.`] },
};
export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(PAGES).map((legal) => ({ legal })); }
export function generateMetadata({ params }: { params: { legal: string } }): Metadata {
  const p = PAGES[params.legal]; return p ? { title: p.title, alternates: { canonical: `/${params.legal}` } } : {};
}
export default function Legal({ params }: { params: { legal: string } }) {
  const p = PAGES[params.legal]; if (!p) notFound();
  return (<div className="prose-cc"><h1 className="mb-4 text-3xl font-extrabold">{p.title}</h1>{p.text.map((t, k) => <p key={k}>{t}</p>)}<p className="text-sm text-slate-500">{SITE.name}</p></div>);
}
