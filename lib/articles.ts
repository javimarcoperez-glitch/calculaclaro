export type Block = { h2?: string; p?: string[]; ul?: string[] };
export type Article = { slug: string; title: string; description: string; date: string; related: string[]; blocks: Block[] };
export const ARTICLES: Article[] = [
  {
    slug: "como-se-calcula-la-cuota-de-una-hipoteca",
    title: "Cómo se calcula la cuota de una hipoteca (con ejemplo)",
    description: "La fórmula del sistema francés explicada paso a paso, con un ejemplo numérico y qué cambia si el tipo es variable.",
    date: "2026-12-10",
    related: ["tin-y-tae-diferencias"],
    blocks: [
      { p: ["La mayoría de hipotecas en España usan el sistema de amortización francés: la cuota mensual es constante y, con el tiempo, cada pago contiene menos intereses y más capital."] },
      { h2: "La fórmula", p: ["Cuota = C · i / (1 − (1 + i)^−n), donde C es el capital prestado, i el tipo de interés mensual (TIN anual dividido entre 12) y n el número total de cuotas."] },
      { h2: "Ejemplo", p: ["Con 200.000 € a 25 años y un 3 % nominal anual: i = 0,03/12 = 0,0025 y n = 300. Aplicando la fórmula, la cuota sale en torno a 948 €. Puedes comprobarlo con la calculadora de hipoteca de esta web."] },
      { h2: "Qué no incluye la cuota", ul: ["Seguros vinculados (hogar, vida) si los has contratado.", "Comisiones de apertura o de amortización anticipada.", "Gastos de notaría, registro e impuestos al formalizar."] },
      { h2: "Hipoteca variable", p: ["En una hipoteca variable el tipo cambia con el índice de referencia en cada revisión, y la cuota se recalcula con el capital pendiente y los plazos restantes. Por eso la cuota calculada hoy es solo una estimación."] },
    ],
  },
  {
    slug: "tin-y-tae-diferencias",
    title: "TIN y TAE: qué son y cuál debes mirar al comparar préstamos",
    description: "Diferencia entre el tipo de interés nominal y la tasa anual equivalente, y por qué la TAE sirve para comparar.",
    date: "2026-12-10",
    related: ["como-se-calcula-la-cuota-de-una-hipoteca"],
    blocks: [
      { p: ["Al comparar financiación verás dos siglas en todas las ofertas. Son distintas y se usan para cosas distintas."] },
      { h2: "TIN", p: ["El tipo de interés nominal es el precio puro del dinero prestado, sin contar comisiones ni la frecuencia de pago. Con él se calcula la cuota."] },
      { h2: "TAE", p: ["La tasa anual equivalente incluye el TIN, la periodicidad de los pagos y ciertos gastos y comisiones obligatorios. Por eso es la cifra adecuada para comparar ofertas entre sí."] },
      { h2: "Cómo usarlas", ul: ["Compara siempre TAE contra TAE y confirma qué gastos incluye.", "Usa el TIN para calcular tu cuota.", "Pregunta por comisiones que la TAE pueda no recoger."] },
    ],
  },
];
