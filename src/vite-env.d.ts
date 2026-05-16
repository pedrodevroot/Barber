/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GOOGLE_CLIENT_ID: string;
  readonly VITE_GOOGLE_API_KEY: string;
  readonly VITE_GOOGLE_CALENDAR_ID: string;
  readonly VITE_BUSINESS_HOURS_START: string;
  readonly VITE_BUSINESS_HOURS_END: string;
  readonly VITE_LUNCH_BREAK_START: string;
  readonly VITE_LUNCH_BREAK_END: string;
  readonly VITE_BOOKING_MODE: "mock" | "live";
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
