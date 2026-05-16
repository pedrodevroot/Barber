import { useEffect, useMemo, useState } from "react";
import { CalendarCheck, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { services, getServiceById } from "../data/services";
import {
  createBooking,
  getAvailableSlots,
  getMode,
} from "../services/googleCalendar";
import type { BookingResult } from "../services/googleCalendar";

function todayISO() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

function maxDateISO() {
  const d = new Date();
  d.setDate(d.getDate() + 60);
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

function maskPhone(v: string) {
  const digits = v.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10)
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function Booking() {
  const [serviceId, setServiceId] = useState(services[0].id);
  const [date, setDate] = useState(todayISO());
  const [time, setTime] = useState("");
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [slots, setSlots] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<BookingResult | null>(null);

  const service = useMemo(() => getServiceById(serviceId)!, [serviceId]);
  const mode = getMode();

  useEffect(() => {
    let cancelled = false;
    setLoadingSlots(true);
    setTime("");
    getAvailableSlots(date, service.durationMinutes)
      .then((s) => {
        if (!cancelled) setSlots(s);
      })
      .catch(() => {
        if (!cancelled) setSlots([]);
      })
      .finally(() => {
        if (!cancelled) setLoadingSlots(false);
      });
    return () => {
      cancelled = true;
    };
  }, [date, service.durationMinutes]);

  const canSubmit =
    !submitting &&
    clientName.trim().length >= 3 &&
    /^\S+@\S+\.\S+$/.test(clientEmail) &&
    clientPhone.replace(/\D/g, "").length >= 10 &&
    !!time;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    setSubmitting(true);
    setResult(null);
    const res = await createBooking({
      service,
      date,
      time,
      clientName: clientName.trim(),
      clientEmail: clientEmail.trim(),
      clientPhone,
    });
    setResult(res);
    setSubmitting(false);
    if (res.success) {
      setSlots((prev) => prev.filter((s) => s !== time));
      setTime("");
    }
  }

  function resetForm() {
    setResult(null);
    setClientName("");
    setClientEmail("");
    setClientPhone("");
  }

  return (
    <section id="agendar" className="section bg-brand-50/60 dark:bg-slate-950/30">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Agende seu <span className="gradient-text">horário</span>
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            Escolha o serviço, data e horário. A confirmação vai direto para o seu e-mail
            e para a agenda do barbeiro.
          </p>
          {mode === "mock" && (
            <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
              <AlertCircle className="h-3.5 w-3.5" />
              Modo demo — configure o Google Calendar no .env para ativar agendamentos reais
            </p>
          )}
        </div>

        <div className="mx-auto mt-12 max-w-4xl">
          {result?.success ? (
            <div className="card text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold">Agendamento confirmado!</h3>
              <p className="mt-2 text-slate-600 dark:text-slate-400">{result.message}</p>
              <div className="mx-auto mt-6 max-w-md rounded-xl bg-slate-50 p-4 text-left dark:bg-slate-900">
                <p className="text-sm">
                  <strong>Serviço:</strong> {service.name}
                </p>
                <p className="text-sm">
                  <strong>Data:</strong> {new Date(date + "T00:00").toLocaleDateString("pt-BR")}
                </p>
                <p className="text-sm">
                  <strong>Horário:</strong> {time || "—"}
                </p>
              </div>
              <button onClick={resetForm} className="btn-primary mt-6">
                Fazer novo agendamento
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="card grid gap-6 lg:grid-cols-2">
              <div className="lg:col-span-2">
                <label className="label">Serviço</label>
                <select
                  className="input"
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                >
                  {services.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} — R$ {s.price.toFixed(0)} · {s.durationMinutes}min
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="label">Data</label>
                <input
                  type="date"
                  className="input"
                  min={todayISO()}
                  max={maxDateISO()}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="label">Horários disponíveis</label>
                {loadingSlots ? (
                  <div className="flex h-[50px] items-center gap-2 text-sm text-slate-500">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Carregando horários...
                  </div>
                ) : slots.length === 0 ? (
                  <p className="text-sm text-slate-500">
                    Nenhum horário disponível nesta data.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {slots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTime(slot)}
                        className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-all ${
                          time === slot
                            ? "border-brand-500 bg-brand-500 text-white"
                            : "border-slate-300 bg-white text-slate-700 hover:border-brand-400 hover:text-brand-600 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="label" htmlFor="name">Nome completo</label>
                <input
                  id="name"
                  className="input"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="João da Silva"
                  required
                  minLength={3}
                />
              </div>

              <div>
                <label className="label" htmlFor="phone">Telefone / WhatsApp</label>
                <input
                  id="phone"
                  className="input"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(maskPhone(e.target.value))}
                  placeholder="(11) 99999-9999"
                  inputMode="tel"
                  required
                />
              </div>

              <div className="lg:col-span-2">
                <label className="label" htmlFor="email">E-mail</label>
                <input
                  id="email"
                  type="email"
                  className="input"
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="seuemail@exemplo.com"
                  required
                />
              </div>

              {result && !result.success && (
                <div className="lg:col-span-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-900/20 dark:text-red-300">
                  <AlertCircle className="mr-2 inline-block h-4 w-4" />
                  {result.message}
                </div>
              )}

              <div className="lg:col-span-2">
                <button type="submit" disabled={!canSubmit} className="btn-primary w-full">
                  {submitting ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Confirmando...
                    </>
                  ) : (
                    <>
                      <CalendarCheck className="h-5 w-5" />
                      Confirmar agendamento
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
