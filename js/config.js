import { PUBLIC_CONFIG } from "./public-config.js";

const supabaseUrl = String(PUBLIC_CONFIG.supabaseUrl ?? "").trim();
const supabaseAnonKey = String(PUBLIC_CONFIG.supabaseAnonKey ?? "").trim();

export const APP_CONFIG = Object.freeze({
  name: "BearInforCurso",
  version: "0.1.1",
  ownerId: "2dfce9de-de4b-57ae-a291-a170c20195cd",
  basePath: new URL(".", document.baseURI).pathname,
  features: Object.freeze({
    audio: true,
    offline: true,
    payments: false,
    pixSupport: true,
    admin: true,
    certificates: false,
    aiAssistant: false,
    supabase: Boolean(supabaseUrl && supabaseAnonKey),
  }),
  supabase: Object.freeze({
    url: supabaseUrl,
    anonKey: supabaseAnonKey,
  }),
  commercial: Object.freeze({
    label: "Preços demonstrativos (exemplos)",
    fullCourseCents: 0,
  }),
});

export const PROJECT_METADATA = Object.freeze({
  ownerId: APP_CONFIG.ownerId,
  name: APP_CONFIG.name,
});
