import { Award, CheckCircle2, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Carlos Eduardo",
    text: "Melhor barbearia da região. Atendimento impecável e o corte ficou perfeito.",
  },
  {
    name: "Rafael Souza",
    text: "Agendamento super prático pelo Google Agenda. Recomendo demais!",
  },
  {
    name: "Lucas Mendes",
    text: "Profissional muito atencioso, ambiente moderno e preço justo.",
  },
];

const highlights = [
  "Especialista em cortes modernos e clássicos",
  "Produtos premium importados",
  "Ambiente higienizado e climatizado",
  "Pontualidade garantida",
];

export function About() {
  return (
    <section id="sobre" className="section">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <div className="relative">
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-brand-200 to-brand-500 opacity-20 blur-2xl" />
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-800">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-brand-500 text-white">
              <Award className="h-8 w-8" />
            </div>
            <h3 className="font-display text-2xl font-bold">Pedro Henrique</h3>
            <p className="text-brand-600 dark:text-brand-400">Barbeiro · 10+ anos de experiência</p>
            <p className="mt-4 text-slate-600 dark:text-slate-400">
              Apaixonado pela arte da barbearia desde os 18 anos. Especializado em
              cortes masculinos modernos, barbas estilizadas e atendimento de
              excelência. Cada cliente é único — e o seu visual também deve ser.
            </p>
            <ul className="mt-6 space-y-3">
              {highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-500" />
                  <span className="text-sm">{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            O que dizem os <span className="gradient-text">clientes</span>
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            Mais de 400 clientes atendidos todo mês. Veja o que eles falam:
          </p>
          <div className="mt-8 space-y-4">
            {testimonials.map((t) => (
              <div key={t.name} className="card relative">
                <Quote className="absolute right-4 top-4 h-8 w-8 text-brand-200 dark:text-brand-800" />
                <p className="italic text-slate-700 dark:text-slate-300">"{t.text}"</p>
                <p className="mt-3 text-sm font-semibold text-brand-600 dark:text-brand-400">
                  — {t.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
