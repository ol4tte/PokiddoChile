/**
 * CONFIGURACIÓN GENERAL — POKIDDO PLAY PARK CHILE
 */

export const BRAND = {
  name: "Pokiddo",
  city: "Buin",
  instagram: "https://www.instagram.com/pokiddobuin/",
  instagramHandle: "@pokiddobuin",
  email: "pokiddo928899999@gmail.com",
  phone: "+56 9 2889 9999",
  address: "Cam. Buin Maipo 2798, Maipo, Buin, Región Metropolitana",
  mapsQuery: "Cam. Buin Maipo 2798, Maipo, Buin, Región Metropolitana",
};

export const BIRTHDAY_BLOCKS = [
  { id: "block-1", label: "12:30 – 14:30" },
  { id: "block-2", label: "15:30 – 17:30" },
  { id: "block-3", label: "18:30 – 20:30" },
];

export const OPENING_HOURS = [
  { day: "Lunes a Viernes", hours: "12:30 — 20:30" },
  { day: "Sábado", hours: "10:00 — 20:30" },
  { day: "Domingo", hours: "10:00 — 20:30" },
  { day: "Feriados", hours: "10:00 — 20:30" },
];

export const NAV_LINKS = [
  { href: "#inicio", label: "Inicio" },
  { href: "#atracciones", label: "Atracciones" },
  { href: "#cumpleanos", label: "Cumpleaños" },
  { href: "#cafeteria", label: "Cafetería" },
  { href: "#equipo", label: "Nuestros Encargados" },
  { href: "#horarios", label: "Horarios" }
];

export function formatCLP(value) {
  if (value === 0) return "Gratis";
  return value.toLocaleString("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 });
}
