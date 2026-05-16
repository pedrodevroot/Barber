import { CalendarCheck, Clock, Star, Check } from "lucide-react";

const previewSlots = [
  { time: "09:00", status: "taken" as const, label: "Reservado" },
  { time: "10:00", status: "taken" as const, label: "Reservado" },
  { time: "11:00", status: "next" as const, label: "Próximo livre" },
  { time: "14:00", status: "available" as const, label: "Disponível" },
  { time: "15:30", status: "available" as const, label: "Disponível" },
  { time: "17:00", status: "available" as const, label: "Disponível" },
];

const weekdays = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const months = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
];

export function Hero() {
  const now = new Date();
  const dayLabel = `${weekdays[now.getDay()]}, ${now.getDate()} de ${months[now.getMonth()]}`;
  const nextSlot = previewSlots.find((s) => s.status === "next");

  return (
    <section id="inicio" className="relative overflow-hidden pt-28 sm:pt-32">
      <div className="gradient-bg-hero absolute inset-0 -z-10" />
      <div className="container-x grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700 dark:border-brand-700/40 dark:bg-brand-900/30 dark:text-brand-300">
            <Star className="h-4 w-4 fill-current" />
            Agendamento online integrado ao Google Agenda
          </span>
          <h1 className="mt-6 font-display text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            Seu visual, <span className="gradient-text">nossa arte</span>.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-slate-600 dark:text-slate-300">
            Cortes precisos, ambiente moderno e atendimento personalizado.
            Agende seu horário em segundos — confirmação automática pelo
            Google Agenda.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#agendar" className="btn-primary">
              <CalendarCheck className="h-5 w-5" />
              Agendar meu horário
            </a>
            <a href="#servicos" className="btn-secondary">
              Ver serviços
            </a>
          </div>
          <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-slate-200 pt-8 dark:border-slate-800">
            <div>
              <dt className="text-sm text-slate-500 dark:text-slate-400">Clientes/mês</dt>
              <dd className="font-display text-2xl font-bold gradient-text">+400</dd>
            </div>
            <div>
              <dt className="text-sm text-slate-500 dark:text-slate-400">Avaliação</dt>
              <dd className="font-display text-2xl font-bold gradient-text">4.9★</dd>
            </div>
            <div>
              <dt className="text-sm text-slate-500 dark:text-slate-400">Experiência</dt>
              <dd className="font-display text-2xl font-bold gradient-text">10 anos</dd>
            </div>
          </dl>
        </div>

        <div className="relative animate-fade-up">
          <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-brand-200/60 blur-2xl dark:bg-brand-700/30" />
          <div className="absolute -bottom-8 -right-4 h-32 w-32 rounded-full bg-brand-300/40 blur-3xl dark:bg-brand-600/30" />

          <div className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-800 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                  Agenda de hoje
                </p>
                <p className="mt-1 font-display text-xl font-bold capitalize">
                  {dayLabel}
                </p>
              </div>
              <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-brand-500 text-white shadow-soft">
                <CalendarCheck className="h-6 w-6" />
              </span>
            </div>

            <div className="mt-6 space-y-2">
              {previewSlots.map((slot) => {
                const isNext = slot.status === "next";
                const isTaken = slot.status === "taken";
                return (
                  <div
                    key={slot.time}
                    className={`flex items-center justify-between rounded-xl border px-4 py-3 transition-all ${
                      isNext
                        ? "border-brand-500 bg-brand-50 dark:bg-brand-900/30"
                        : isTaken
                        ? "border-slate-200 bg-slate-50 opacity-60 dark:border-slate-700 dark:bg-slate-900/40"
                        : "border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Clock
                        className={`h-4 w-4 ${
                          isNext
                            ? "text-brand-600 dark:text-brand-400"
                            : "text-slate-400"
                        }`}
                      />
                      <span
                        className={`font-display font-bold ${
                          isTaken ? "text-slate-400 line-through" : ""
                        }`}
                      >
                        {slot.time}
                      </span>
                    </div>
                    <span
                      className={`flex items-center gap-1 text-xs font-medium ${
                        isNext
                          ? "text-brand-700 dark:text-brand-300"
                          : isTaken
                          ? "text-slate-400"
                          : "text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      {isNext && <Check className="h-3.5 w-3.5" />}
                      {slot.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5 dark:border-slate-700">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Próximo livre</p>
                <p className="font-display text-2xl font-bold gradient-text">
                  {nextSlot?.time ?? "—"}
                </p>
              </div>
              <a href="#agendar" className="btn-primary !px-5 !py-2.5 text-sm">
                Reservar agora
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
