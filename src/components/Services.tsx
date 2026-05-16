import { Clock } from "lucide-react";
import { services } from "../data/services";

export function Services() {
  return (
    <section id="servicos" className="section bg-slate-50 dark:bg-slate-950/30">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Nossos <span className="gradient-text">serviços</span>
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            Tudo o que você precisa para sair daqui com a melhor versão do seu visual.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.id}
                className="card group hover:-translate-y-1 hover:border-brand-300 hover:shadow-soft dark:hover:border-brand-700"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-600 transition-colors group-hover:bg-brand-500 group-hover:text-white dark:bg-brand-900/40 dark:text-brand-300">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-xl font-semibold">{s.name}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  {s.description}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-700">
                  <span className="font-display text-2xl font-bold gradient-text">
                    R$ {s.price.toFixed(0)}
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400">
                    <Clock className="h-4 w-4" />
                    {s.durationMinutes} min
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
