import { Clock, Instagram, MapPin, MessageCircle, Phone } from "lucide-react";

export function Contact() {
  return (
    <section id="contato" className="section bg-slate-50 dark:bg-slate-950/30">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Onde nos <span className="gradient-text">encontrar</span>
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            Estamos esperando você. Venha conhecer o espaço.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="card flex items-start gap-4 hover:border-brand-400"
            >
              <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-600 dark:bg-brand-900/40 dark:text-brand-300">
                <MessageCircle className="h-6 w-6" />
              </span>
              <div>
                <h3 className="font-semibold">WhatsApp</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  (11) 99999-9999 — resposta rápida
                </p>
              </div>
            </a>

            <a href="tel:+5511999999999" className="card flex items-start gap-4 hover:border-brand-400">
              <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-600 dark:bg-brand-900/40 dark:text-brand-300">
                <Phone className="h-6 w-6" />
              </span>
              <div>
                <h3 className="font-semibold">Telefone</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  (11) 3333-3333
                </p>
              </div>
            </a>

            <div className="card flex items-start gap-4">
              <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-600 dark:bg-brand-900/40 dark:text-brand-300">
                <MapPin className="h-6 w-6" />
              </span>
              <div>
                <h3 className="font-semibold">Endereço</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Av. Paulista, 1000 — Bela Vista<br />São Paulo · SP
                </p>
              </div>
            </div>

            <div className="card flex items-start gap-4">
              <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-600 dark:bg-brand-900/40 dark:text-brand-300">
                <Clock className="h-6 w-6" />
              </span>
              <div>
                <h3 className="font-semibold">Horário de funcionamento</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Terça a Sábado · 09h às 19h<br />Domingo e Segunda · Fechado
                </p>
              </div>
            </div>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="card flex items-start gap-4 hover:border-brand-400"
            >
              <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-600 dark:bg-brand-900/40 dark:text-brand-300">
                <Instagram className="h-6 w-6" />
              </span>
              <div>
                <h3 className="font-semibold">Instagram</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  @studiobarber33
                </p>
              </div>
            </a>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800">
            <iframe
              title="Mapa do Studio Barber 33"
              src="https://www.google.com/maps?q=Avenida%20Paulista%201000%2C%20S%C3%A3o%20Paulo&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[400px] w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
