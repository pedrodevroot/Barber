/**
 * Serviço de integração com Google Calendar.
 *
 * Dois modos:
 *  - mock: simula slots e agendamentos em memória/localStorage (ideal para dev/demo).
 *  - live: usa o Google Calendar API via Google Identity Services (gapi).
 *
 * Configuração para produção (modo live):
 *  1. Acesse https://console.cloud.google.com/
 *  2. Crie um projeto, habilite Google Calendar API
 *  3. Crie credenciais OAuth 2.0 (Web application)
 *     - Origens autorizadas: http://localhost:5173 e seu domínio de produção
 *  4. Crie uma API Key (restrita ao Calendar API)
 *  5. Preencha VITE_GOOGLE_CLIENT_ID e VITE_GOOGLE_API_KEY no .env
 *  6. Defina VITE_BOOKING_MODE=live
 *
 * Observação: em produção, recomenda-se um backend que mantenha o refresh token
 * do barbeiro com segurança. Esta implementação client-side é adequada para um
 * fluxo onde o próprio barbeiro autentica seu calendário no painel admin.
 */

import type { Service } from "../data/services";

export interface BookingPayload {
  service: Service;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  clientName: string;
  clientEmail: string;
  clientPhone: string;
}

export interface BookingResult {
  success: boolean;
  eventId?: string;
  message: string;
}

const MODE = (import.meta.env.VITE_BOOKING_MODE ?? "mock") as "mock" | "live";
const HOURS_START = Number(import.meta.env.VITE_BUSINESS_HOURS_START ?? 9);
const HOURS_END = Number(import.meta.env.VITE_BUSINESS_HOURS_END ?? 19);
const LUNCH_START = Number(import.meta.env.VITE_LUNCH_BREAK_START ?? 12);
const LUNCH_END = Number(import.meta.env.VITE_LUNCH_BREAK_END ?? 13);
const CALENDAR_ID = import.meta.env.VITE_GOOGLE_CALENDAR_ID ?? "primary";

const MOCK_STORAGE_KEY = "barbearia:mock-bookings";

interface MockBooking {
  date: string;
  time: string;
  durationMinutes: number;
}

function readMockBookings(): MockBooking[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(MOCK_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as MockBooking[]) : [];
  } catch {
    return [];
  }
}

function writeMockBookings(items: MockBooking[]) {
  window.localStorage.setItem(MOCK_STORAGE_KEY, JSON.stringify(items));
}

function formatTime(h: number, m: number) {
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function generateDaySlots(durationMinutes: number): string[] {
  const slots: string[] = [];
  const step = durationMinutes;
  for (let h = HOURS_START; h < HOURS_END; h++) {
    for (let m = 0; m < 60; m += step) {
      if (h >= LUNCH_START && h < LUNCH_END) continue;
      const endHour = h + Math.floor((m + step) / 60);
      const endMin = (m + step) % 60;
      if (endHour > HOURS_END) continue;
      if (endHour === HOURS_END && endMin > 0) continue;
      slots.push(formatTime(h, m));
    }
  }
  return slots;
}

function isPastSlot(date: string, time: string): boolean {
  const [y, mo, d] = date.split("-").map(Number);
  const [h, mi] = time.split(":").map(Number);
  const slotDate = new Date(y, mo - 1, d, h, mi);
  return slotDate.getTime() <= Date.now();
}

function isSunday(date: string): boolean {
  const [y, mo, d] = date.split("-").map(Number);
  return new Date(y, mo - 1, d).getDay() === 0;
}

async function getAvailableSlotsMock(date: string, durationMinutes: number): Promise<string[]> {
  await new Promise((r) => setTimeout(r, 300));
  if (isSunday(date)) return [];
  const all = generateDaySlots(durationMinutes);
  const bookings = readMockBookings().filter((b) => b.date === date);
  return all.filter((slot) => {
    if (isPastSlot(date, slot)) return false;
    return !bookings.some((b) => b.time === slot);
  });
}

async function createEventMock(payload: BookingPayload): Promise<BookingResult> {
  await new Promise((r) => setTimeout(r, 600));
  const bookings = readMockBookings();
  bookings.push({
    date: payload.date,
    time: payload.time,
    durationMinutes: payload.service.durationMinutes,
  });
  writeMockBookings(bookings);
  return {
    success: true,
    eventId: `mock-${Date.now()}`,
    message: "Agendamento confirmado (modo demo).",
  };
}

/* ---------- live (Google Calendar API) ---------- */

interface GapiClient {
  client: {
    init: (config: { apiKey: string; discoveryDocs: string[] }) => Promise<void>;
    calendar: {
      events: {
        list: (params: Record<string, unknown>) => Promise<{ result: { items: GoogleEvent[] } }>;
        insert: (params: Record<string, unknown>) => Promise<{ result: { id: string } }>;
      };
    };
    setToken: (token: { access_token: string } | null) => void;
  };
  load: (api: string, cb: () => void) => void;
}

interface GoogleEvent {
  start: { dateTime?: string; date?: string };
  end: { dateTime?: string; date?: string };
}

declare global {
  interface Window {
    gapi?: GapiClient;
    google?: {
      accounts: {
        oauth2: {
          initTokenClient: (config: {
            client_id: string;
            scope: string;
            callback: (resp: { access_token: string; error?: string }) => void;
          }) => { requestAccessToken: (opts?: { prompt?: string }) => void };
        };
      };
    };
  }
}

let gapiReady = false;
let accessToken: string | null = null;

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) {
      resolve();
      return;
    }
    const s = document.createElement("script");
    s.src = src;
    s.async = true;
    s.defer = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error(`Falha ao carregar ${src}`));
    document.head.appendChild(s);
  });
}

async function ensureGapi(): Promise<void> {
  if (gapiReady) return;
  await loadScript("https://apis.google.com/js/api.js");
  await loadScript("https://accounts.google.com/gsi/client");
  await new Promise<void>((resolve) => window.gapi!.load("client", resolve));
  await window.gapi!.client.init({
    apiKey: import.meta.env.VITE_GOOGLE_API_KEY,
    discoveryDocs: ["https://www.googleapis.com/discovery/v1/apis/calendar/v3/rest"],
  });
  gapiReady = true;
}

async function ensureAuth(): Promise<void> {
  if (accessToken) {
    window.gapi!.client.setToken({ access_token: accessToken });
    return;
  }
  await new Promise<void>((resolve, reject) => {
    const tokenClient = window.google!.accounts.oauth2.initTokenClient({
      client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
      scope: "https://www.googleapis.com/auth/calendar.events",
      callback: (resp) => {
        if (resp.error) {
          reject(new Error(resp.error));
          return;
        }
        accessToken = resp.access_token;
        window.gapi!.client.setToken({ access_token: accessToken });
        resolve();
      },
    });
    tokenClient.requestAccessToken({ prompt: "" });
  });
}

async function getAvailableSlotsLive(date: string, durationMinutes: number): Promise<string[]> {
  await ensureGapi();
  await ensureAuth();
  if (isSunday(date)) return [];

  const timeMin = new Date(`${date}T00:00:00`).toISOString();
  const timeMax = new Date(`${date}T23:59:59`).toISOString();

  const resp = await window.gapi!.client.calendar.events.list({
    calendarId: CALENDAR_ID,
    timeMin,
    timeMax,
    singleEvents: true,
    orderBy: "startTime",
  });

  const busy = resp.result.items
    .map((ev) => ev.start.dateTime)
    .filter((dt): dt is string => Boolean(dt))
    .map((dt) => {
      const d = new Date(dt);
      return formatTime(d.getHours(), d.getMinutes());
    });

  return generateDaySlots(durationMinutes).filter(
    (slot) => !busy.includes(slot) && !isPastSlot(date, slot)
  );
}

async function createEventLive(payload: BookingPayload): Promise<BookingResult> {
  await ensureGapi();
  await ensureAuth();

  const [y, mo, d] = payload.date.split("-").map(Number);
  const [h, mi] = payload.time.split(":").map(Number);
  const start = new Date(y, mo - 1, d, h, mi);
  const end = new Date(start.getTime() + payload.service.durationMinutes * 60_000);

  const event = {
    summary: `Agendamento — ${payload.clientName} — ${payload.service.name}`,
    description: [
      `Cliente: ${payload.clientName}`,
      `Telefone: ${payload.clientPhone}`,
      `Serviço: ${payload.service.name}`,
      `Valor: R$ ${payload.service.price.toFixed(2)}`,
    ].join("\n"),
    start: { dateTime: start.toISOString(), timeZone: "America/Sao_Paulo" },
    end: { dateTime: end.toISOString(), timeZone: "America/Sao_Paulo" },
    attendees: [{ email: payload.clientEmail }],
    reminders: {
      useDefault: false,
      overrides: [
        { method: "email", minutes: 60 },
        { method: "popup", minutes: 30 },
      ],
    },
  };

  const resp = await window.gapi!.client.calendar.events.insert({
    calendarId: CALENDAR_ID,
    sendUpdates: "all",
    resource: event,
  });

  return {
    success: true,
    eventId: resp.result.id,
    message: "Agendamento confirmado! Você receberá um convite por e-mail.",
  };
}

/* ---------- API pública ---------- */

export async function getAvailableSlots(
  date: string,
  durationMinutes: number
): Promise<string[]> {
  if (MODE === "live") return getAvailableSlotsLive(date, durationMinutes);
  return getAvailableSlotsMock(date, durationMinutes);
}

export async function createBooking(payload: BookingPayload): Promise<BookingResult> {
  try {
    if (MODE === "live") return await createEventLive(payload);
    return await createEventMock(payload);
  } catch (err) {
    return {
      success: false,
      message: err instanceof Error ? err.message : "Erro ao criar agendamento.",
    };
  }
}

export function getMode(): "mock" | "live" {
  return MODE;
}
