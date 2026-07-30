/**
 * Set de íconos SVG (stroke, estilo Lucide) — sin dependencias externas.
 * Cada función devuelve un string SVG listo para insertar en innerHTML.
 */
function svg(paths, viewBox = "0 0 24 24") {
  return `<svg viewBox="${viewBox}" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

export const ICONS = {
  trampoline: svg('<ellipse cx="12" cy="17" rx="9" ry="3"/><path d="M3 17c0-6 4-10 9-10s9 4 9 10"/><path d="M12 7V3"/><path d="M8 4l1.5 2"/><path d="M16 4l-1.5 2"/>'),
  climbing: svg('<path d="M4 21l6-14 4 8 3-5 3 11"/><circle cx="7" cy="5" r="2"/>'),
  foam: svg('<circle cx="7" cy="8" r="3"/><circle cx="14" cy="6" r="2.4"/><circle cx="18" cy="10" r="2.2"/><circle cx="9" cy="14" r="2.6"/><circle cx="16" cy="15" r="2.8"/><path d="M3 20h18"/>'),
  balls: svg('<circle cx="7" cy="9" r="3"/><circle cx="15" cy="7" r="2.5"/><circle cx="18" cy="14" r="2.3"/><circle cx="9" cy="16" r="2.8"/>'),
  ninja: svg('<circle cx="12" cy="5" r="2"/><path d="M12 7v6"/><path d="M7 10l5 3 5-3"/><path d="M9 21l3-6 3 6"/>'),
  slide: svg('<path d="M5 21c8 0 5-9 13-9"/><path d="M18 8v4h-4"/><circle cx="6" cy="5" r="2"/><path d="M6 7v6l-3 8"/>'),
  toddler: svg('<circle cx="12" cy="6" r="3"/><path d="M7 21l2-8h6l2 8"/><path d="M9 13V9h6v4"/>'),
  games: svg('<rect x="3" y="6" width="18" height="12" rx="3"/><path d="M8 10v4M6 12h4"/><circle cx="16" cy="10.5" r="1"/><circle cx="18" cy="13" r="1"/>'),
  school: svg('<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M5 10.5V16c0 1.5 3 3 7 3s7-1.5 7-3v-5.5"/>'),
  heart: svg('<path d="M12 21s-7-4.4-9.5-8.7C.7 8.6 2.3 5 6 5c2 0 3.4 1 4.5 2.5C11.6 6 13 5 15 5c3.7 0 5.3 3.6 3.5 7.3C19 16.6 12 21 12 21z"/>'),
  shield: svg('<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/>'),
  sparkle: svg('<path d="M12 2l1.8 5.6L19.5 9l-5.7 1.4L12 16l-1.8-5.6L4.5 9l5.7-1.4L12 2z"/>'),
  users: svg('<circle cx="9" cy="8" r="3"/><path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6"/><circle cx="18" cy="9" r="2.4"/><path d="M22 20c0-2.7-1.8-4.8-4.5-5.5"/>'),
  check: svg('<path d="M20 6L9 17l-5-5"/>'),
  cross: svg('<path d="M18 6L6 18M6 6l12 12"/>'),
  pin: svg('<path d="M12 21s7-6.5 7-12a7 7 0 10-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="9" r="2.6"/>'),
  clock: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>'),
  mail: svg('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/>'),
  phone: svg('<path d="M4 5c0 8.3 6.7 15 15 15l3-4-6-2-2 2c-2.7-1.3-4.7-3.3-6-6l2-2-2-6-4 3z"/>'),
  instagram: svg('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1"/>'),
  tiktok: svg('<path d="M9 12a4 4 0 104 4V4a5 5 0 005 5"/>'),
  whatsapp: svg('<path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5.1-.7.4-.2.3-.8 .9-1 1.1-.2.2-.4.2-.7.1s-1.3-.5-2.5-1.5c-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5s-.7-1.7-.9-2.3c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.2-1.2 2.9 1.2 3.4 1.4 3.6c.2.3 2.4 3.7 5.8 5.2.8.4 1.5.6 2 .7 1 .3 1.8.3 2.5.2.8-.1 2.3-1 2.6-1.9.3-.9.3-1.7.2-1.9-.1-.2-.3-.3-.6-.4z"/><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2z"/>'),
  calendar: svg('<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
  search: svg('<circle cx="11" cy="11" r="7"/><path d="M21 21l-4-4"/>'),
  bell: svg('<path d="M6 9a6 6 0 0112 0c0 5 2 6 2 6H4s2-1 2-6z"/><path d="M10 20a2 2 0 004 0"/>'),
  logout: svg('<path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/>'),
  edit: svg('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>'),
  trash: svg('<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/>'),
  download: svg('<path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M5 21h14"/>'),
  filter: svg('<path d="M4 5h16l-6 8v6l-4-2v-4L4 5z"/>'),
  plus: svg('<path d="M12 5v14M5 12h14"/>'),
  chevronRight: svg('<path d="M9 6l6 6-6 6"/>'),
  lock: svg('<rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/>'),
  eye: svg('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>'),
  coffee: svg('<path d="M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8zM6 1v3M10 1v3M14 1v3"/>'),
  cup: svg('<path d="M17 8h1a3 3 0 010 6h-1M3 8h14v7a3 3 0 01-3 3H6a3 3 0 01-3-3V8zM6 2v2M10 2v2M14 2v2"/>'),
};
