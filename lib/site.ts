export const SITE = {
  name: "CalculaClaro",
  tagline: "Calculadoras financieras y guías claras para España",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://tudominio.com",
  adsClient: process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "",
  slotTop: process.env.NEXT_PUBLIC_AD_SLOT_TOP || "",
  slotArticle: process.env.NEXT_PUBLIC_AD_SLOT_INARTICLE || "",
};
export const CALCS = [
  { slug: "hipoteca", title: "Calculadora de hipoteca", desc: "Cuota mensual, intereses totales y coste final de tu hipoteca.", amount: 200000, rate: 3, years: 25 },
  { slug: "prestamo", title: "Calculadora de préstamo personal", desc: "Cuánto pagarás al mes y cuántos intereses suma tu préstamo.", amount: 10000, rate: 7, years: 5 },
];
