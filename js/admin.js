import { auth, reservations, workers, shifts, notifications, seedDemoDataIfEmpty, STATUS_LABEL, STATUS_COLOR } from "./store.js";
import { BIRTHDAY_BLOCKS } from "./config.js";
import { ICONS } from "./icons.js";

seedDemoDataIfEmpty();
const user = auth.requireAuth();
if (!user) throw new Error("redirecting");

document.querySelectorAll("[data-icon]").forEach((el) => {
  if (ICONS[el.dataset.icon]) el.innerHTML = ICONS[el.dataset.icon];
});

const blockLabel = (id) => BIRTHDAY_BLOCKS.find((b) => b.id === id)?.label || id;
const initials = (name) => name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();
const fmtDate = (iso) => new Date(iso + "T00:00:00").toLocaleDateString("es-CL", { day: "2-digit", month: "short" });

// Feriados nacionales de Chile (MM-DD)
const CHILE_HOLIDAYS = [
  "01-01", "04-18", "04-19", "05-01", "05-21", "06-20", "06-29",
  "07-16", "08-15", "09-18", "09-19", "09-20", "10-12", "10-31",
  "11-01", "12-08", "12-25"
];

/* ---------------------------------------------------------------------- */
/* SIDEBAR / TOPBAR USER                                                  */
/* ---------------------------------------------------------------------- */
function updateUserDisplay() {
  const current = auth.currentUser() || user;
  document.getElementById("sidebarAvatar").textContent = initials(current.name);
  document.getElementById("sidebarName").textContent = current.name;
  document.getElementById("topbarName").textContent = current.name.split(" ")[0];
}
updateUserDisplay();

document.getElementById("logoutBtn").addEventListener("click", () => { auth.logout(); window.location.href = "login.html"; });

/* ---------------------------------------------------------------------- */
/* GESTIÓN DE PERFIL (MODAL SUPERVISOR)                                   */
/* ---------------------------------------------------------------------- */
const profileOverlay = document.getElementById("profileModalOverlay");
const profileForm = document.getElementById("profileForm");

document.getElementById("sidebarUserBlock")?.addEventListener("click", () => {
  const cur = auth.currentUser();
  if (!cur) return;
  document.getElementById("profileName").value = cur.name;
  document.getElementById("profileEmail").value = cur.email;
  document.getElementById("profileAlert").className = "auth-alert";
  profileOverlay.classList.add("is-open");
});

document.getElementById("profileModalClose")?.addEventListener("click", () => profileOverlay.classList.remove("is-open"));
document.getElementById("profileModalCancel")?.addEventListener("click", () => profileOverlay.classList.remove("is-open"));

profileForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const alertEl = document.getElementById("profileAlert");
  const newName = document.getElementById("profileName").value.trim();
  if (!newName) return;
  auth.updateProfile(newName);
  updateUserDisplay();
  alertEl.textContent = "Perfil actualizado con éxito.";
  alertEl.className = "auth-alert is-success";
  setTimeout(() => profileOverlay.classList.remove("is-open"), 600);
});

const blockFilterSelect = document.getElementById("blockFilter");
BIRTHDAY_BLOCKS.forEach((b) => {
  const opt = document.createElement("option");
  opt.value = b.id; opt.textContent = b.label;
  blockFilterSelect.appendChild(opt);
});

/* ---------------------------------------------------------------------- */
/* STATS                                                                   */
/* ---------------------------------------------------------------------- */
function renderStats() {
  const s = reservations.stats();
  const grid = document.getElementById("statsGrid");
  const cards = [
    { label: "Reservas hoy", value: s.today, icon: "calendar", bg: "var(--grad-purple)" },
    { label: "🟡 Pendientes", value: s.pending, icon: "clock", bg: "linear-gradient(135deg, #eab308, #ca8a04)" },
    { label: "🩷 Reservados (50%)", value: s.reserved, icon: "sparkle", bg: "linear-gradient(135deg, #ec4899, #be185d)" },
    { label: "🟢 Confirmados (100%)", value: s.confirmed, icon: "check", bg: "linear-gradient(135deg, #22c55e, #16a34a)" },
  ];
  grid.innerHTML = cards.map((c) => `
    <div class="stat-card">
      <div class="stat-card__icon" style="background:${c.bg}">${ICONS[c.icon]}</div>
      <strong>${c.value}</strong>
      <span>${c.label}</span>
    </div>
  `).join("");

  const notifDot = document.getElementById("notifDot");
  notifDot.style.display = s.pending > 0 ? "block" : "none";
}

/* ---------------------------------------------------------------------- */
/* TODAY + UPCOMING                                                        */
/* ---------------------------------------------------------------------- */
function renderTodayAndUpcoming() {
  const today = new Date().toISOString().slice(0, 10);
  const all = reservations.getAll();
  const todayList = all.filter((r) => r.date === today && r.status !== "cancelled");
  const upcoming = reservations.stats().upcoming.filter((r) => r.date !== today);

  const itemTpl = (r) => `
    <div class="upcoming-item">
      <div class="upcoming-item__date"><strong>${fmtDate(r.date).split(" ")[0]}</strong><span>${fmtDate(r.date).split(" ")[1]}</span></div>
      <div class="upcoming-item__info">
        <strong>${r.childName} · ${r.parentName}</strong>
        <span>${blockLabel(r.block)} · ${r.guests} invitados</span>
      </div>
      <span class="status-tag ${r.status}">${STATUS_LABEL[r.status] || r.status}</span>
    </div>`;

  document.getElementById("todayList").innerHTML = todayList.length
    ? todayList.map(itemTpl).join("")
    : `<div class="empty-state"><div data-icon="calendar" style="display:flex;justify-content:center;">${ICONS.calendar}</div><p>No hay reservas para hoy.</p></div>`;

  document.getElementById("upcomingList").innerHTML = upcoming.length
    ? upcoming.map(itemTpl).join("")
    : `<div class="empty-state"><div data-icon="sparkle" style="display:flex;justify-content:center;">${ICONS.sparkle}</div><p>No hay próximos cumpleaños agendados.</p></div>`;
}

/* ---------------------------------------------------------------------- */
/* CALENDAR (SÁBADO COLOR DISTINTIVO MORADO BRILLANTE #8b5cf6)           */
/* ---------------------------------------------------------------------- */
let calDate = new Date();
calDate.setDate(1);

function renderCalendarWeekdays() {
  const wrap = document.getElementById("calendarWeekdays");
  wrap.innerHTML = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"].map((d) => `<div class="calendar-weekday">${d}</div>`).join("");
}

function renderCalendar() {
  const grid = document.getElementById("calendarGrid");
  const label = document.getElementById("calLabel");
  const year = calDate.getFullYear();
  const month = calDate.getMonth();
  label.textContent = calDate.toLocaleDateString("es-CL", { month: "long", year: "numeric" });

  const firstDay = new Date(year, month, 1);
  const startOffset = (firstDay.getDay() + 6) % 7; // lunes = 0
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const all = reservations.getAll();
  const todayIso = new Date().toISOString().slice(0, 10);

  let html = "";
  for (let i = 0; i < startOffset; i++) html += `<div class="calendar-day is-empty"></div>`;

  for (let day = 1; day <= daysInMonth; day++) {
    const iso = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const dateObj = new Date(year, month, day);
    const dayOfWeek = dateObj.getDay(); // 0 = Domingo, 6 = Sábado
    const isSaturday = dayOfWeek === 6;
    const isSunday = dayOfWeek === 0;
    const monthDayStr = `${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const isHoliday = CHILE_HOLIDAYS.includes(monthDayStr);

    let calClass = "calendar-day cal-day";
    if (iso === todayIso) calClass += " is-today";
    if (isHoliday) {
      calClass += " is-holiday";
    } else if (isSaturday) {
      calClass += " is-saturday";
    } else if (isSunday) {
      calClass += " is-sunday";
    }

    const dayReservations = all.filter((r) => r.date === iso);
    const dots = dayReservations.slice(0, 4).map((r) => `<span style="background:${STATUS_COLOR[r.status] || '#8b5cf6'}"></span>`).join("");
    html += `<div class="${calClass}" data-date="${iso}" tabindex="0" role="button" aria-label="Ver reservas del ${day}">
      <span class="calendar-day__num cal-num">${day}</span>
      <div class="calendar-day__dots">${dots}</div>
    </div>`;
  }
  grid.innerHTML = html;

  grid.querySelectorAll(".calendar-day[data-date]").forEach((cell) => {
    cell.addEventListener("click", () => {
      document.getElementById("searchInput").value = cell.dataset.date;
      applyFilters();
      document.getElementById("reservas").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

document.getElementById("calPrev").addEventListener("click", () => { calDate.setMonth(calDate.getMonth() - 1); renderCalendar(); });
document.getElementById("calNext").addEventListener("click", () => { calDate.setMonth(calDate.getMonth() + 1); renderCalendar(); });

/* ---------------------------------------------------------------------- */
/* TABLE + FILTERS                                                         */
/* ---------------------------------------------------------------------- */
function applyFilters() {
  const q = document.getElementById("searchInput").value.trim().toLowerCase();
  const status = document.getElementById("statusFilter").value;
  const block = document.getElementById("blockFilter").value;

  let rows = reservations.getAll();
  if (q) {
    rows = rows.filter((r) =>
      [r.parentName, r.phone, r.email, r.date, r.childName].join(" ").toLowerCase().includes(q)
    );
  }
  if (status) rows = rows.filter((r) => r.status === status);
  if (block) rows = rows.filter((r) => r.block === block);

  renderTable(rows);
}

function renderTable(rows) {
  const tbody = document.getElementById("reservationsTableBody");
  const empty = document.getElementById("tableEmptyState");

  if (!rows.length) {
    tbody.innerHTML = "";
    empty.style.display = "block";
    return;
  }
  empty.style.display = "none";

  tbody.innerHTML = rows.map((r) => `
    <tr data-id="${r.id}">
      <td>${fmtDate(r.date)}</td>
      <td>${blockLabel(r.block)}</td>
      <td><strong>${r.parentName}</strong><br><span style="color:var(--text-soft); font-size:0.8rem;">Cumpleañero: ${r.childName} (${r.childAge} años)</span></td>
      <td>${r.guests} niños</td>
      <td>
        <select class="status-select ${r.status}" data-action="status" data-id="${r.id}">
          ${Object.entries(STATUS_LABEL).map(([val, txt]) => `<option value="${val}" ${r.status === val ? "selected" : ""}>${txt}</option>`).join("")}
        </select>
      </td>
      <td>
        <div class="row-actions">
          <button data-action="edit" data-id="${r.id}" aria-label="Editar reserva">${ICONS.edit}</button>
          <button data-action="delete" data-id="${r.id}" class="danger" aria-label="Eliminar reserva">${ICONS.trash}</button>
        </div>
      </td>
    </tr>
  `).join("");

  tbody.querySelectorAll('[data-action="status"]').forEach((sel) => {
    sel.addEventListener("change", () => {
      reservations.update(sel.dataset.id, { status: sel.value });
      refreshAll();
    });
  });
  tbody.querySelectorAll('[data-action="edit"]').forEach((btn) => {
    btn.addEventListener("click", () => openModal(reservations.getById(btn.dataset.id)));
  });
  tbody.querySelectorAll('[data-action="delete"]').forEach((btn) => {
    btn.addEventListener("click", () => {
      if (confirm("¿Eliminar esta reserva? Esta acción no se puede deshacer.")) {
        reservations.remove(btn.dataset.id);
        refreshAll();
      }
    });
  });
}

["searchInput", "statusFilter", "blockFilter"].forEach((id) => {
  document.getElementById(id).addEventListener("input", applyFilters);
});

/* ---------------------------------------------------------------------- */
/* EXPORT CSV                                                              */
/* ---------------------------------------------------------------------- */
document.getElementById("exportBtn").addEventListener("click", () => {
  const rows = reservations.getAll();
  const header = ["Fecha", "Bloque", "Apoderado", "Teléfono", "Correo", "Cumpleañero", "Edad", "Invitados", "Estado", "Observaciones"];
  const csvRows = rows.map((r) => [
    r.date, blockLabel(r.block), r.parentName, r.phone, r.email, r.childName, r.childAge, r.guests, STATUS_LABEL[r.status] || r.status, (r.observations || "").replace(/\n/g, " "),
  ]);
  const csv = [header, ...csvRows].map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = `pokiddo-reservas-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
});

/* ---------------------------------------------------------------------- */
/* MODAL FORMULARIO COMPLETO DE CUMPLEAÑOS                                */
/* ---------------------------------------------------------------------- */
const overlay = document.getElementById("reservationModalOverlay");
const modalForm = document.getElementById("modalForm");
const modalBlockSelect = document.getElementById("modalBlock");
BIRTHDAY_BLOCKS.forEach((b) => {
  const opt = document.createElement("option");
  opt.value = b.id; opt.textContent = b.label;
  modalBlockSelect.appendChild(opt);
});

function openModal(reservation = null) {
  document.getElementById("modalAlert").className = "auth-alert";
  document.getElementById("modalTitle").textContent = reservation ? "Editar Reserva de Cumpleaños" : "Nueva Reserva de Cumpleaños";
  document.getElementById("modalId").value = reservation?.id || "";
  document.getElementById("modalParentName").value = reservation?.parentName || "";
  document.getElementById("modalPhone").value = reservation?.phone || "";
  document.getElementById("modalEmail").value = reservation?.email || "";
  document.getElementById("modalChildName").value = reservation?.childName || "";
  document.getElementById("modalChildAge").value = reservation?.childAge || "";
  document.getElementById("modalGuests").value = reservation?.guests || "";
  document.getElementById("modalDate").value = reservation?.date || new Date().toISOString().slice(0, 10);
  document.getElementById("modalBlock").value = reservation?.block || BIRTHDAY_BLOCKS[0].id;
  document.getElementById("modalStatus").value = reservation?.status || "pending";
  document.getElementById("modalObservations").value = reservation?.observations || "";
  overlay.classList.add("is-open");
}
function closeModal() { overlay.classList.remove("is-open"); }

document.getElementById("newReservationBtn").addEventListener("click", () => openModal());
document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("modalCancel").addEventListener("click", closeModal);
overlay.addEventListener("click", (e) => { if (e.target === overlay) closeModal(); });

modalForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const alertEl = document.getElementById("modalAlert");
  const id = document.getElementById("modalId").value;
  const payload = {
    parentName: document.getElementById("modalParentName").value.trim(),
    phone: document.getElementById("modalPhone").value.trim(),
    email: document.getElementById("modalEmail").value.trim(),
    childName: document.getElementById("modalChildName").value.trim(),
    childAge: Number(document.getElementById("modalChildAge").value),
    guests: Number(document.getElementById("modalGuests").value),
    date: document.getElementById("modalDate").value,
    block: document.getElementById("modalBlock").value,
    status: document.getElementById("modalStatus").value,
    observations: document.getElementById("modalObservations").value.trim(),
  };
  try {
    if (id) {
      reservations.update(id, payload);
    } else {
      const created = reservations.create(payload);
      notifications.sendReservationEmails(created);
    }
    closeModal();
    refreshAll();
  } catch (err) {
    alertEl.textContent = err.message;
    alertEl.className = "auth-alert is-error";
  }
});

/* ---------------------------------------------------------------------- */
/* SECCIÓN 1: TRABAJADORES (REGISTRO, EDICIÓN E INCORPORACIÓN INMEDIATA)   */
/* ---------------------------------------------------------------------- */
const workerEditOverlay = document.getElementById("workerEditModalOverlay");
const workerEditForm = document.getElementById("workerEditForm");

function renderWorkersTable() {
  const tbody = document.getElementById("workersTableBody");
  const selectEl = document.getElementById("shiftWorkerSelect");
  if (!tbody) return;

  const list = workers.getAll();
  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="4" style="text-align:center; padding:18px; color:var(--text-soft);">No hay trabajadores registrados.</td></tr>`;
    if (selectEl) selectEl.innerHTML = `<option value="">No hay trabajadores disponibles</option>`;
    return;
  }

  // Renderizar tabla con botones de Editar y Eliminar
  tbody.innerHTML = list.map((w) => `
    <tr>
      <td><strong>${w.name}</strong></td>
      <td><span class="status-tag confirmed">${w.area}</span></td>
      <td>${w.email}</td>
      <td>
        <div class="row-actions">
          <button class="btn btn-ghost btn-sm" data-action="edit-worker" data-id="${w.id}" title="Editar trabajador">${ICONS.edit || 'Editar'}</button>
          <button class="btn btn-ghost btn-sm danger" data-action="delete-worker" data-id="${w.id}" title="Eliminar/Desactivar">${ICONS.trash || 'Eliminar'}</button>
        </div>
      </td>
    </tr>
  `).join("");

  // Actualizar dropdown en sección de turnos de inmediato
  if (selectEl) {
    selectEl.innerHTML = list.map((w) => `<option value="${w.id}" data-name="${w.name}" data-area="${w.area}">${w.name} (${w.area})</option>`).join("");
  }

  // Event Listeners de Edición
  tbody.querySelectorAll('[data-action="edit-worker"]').forEach((btn) => {
    btn.addEventListener("click", () => {
      const wrk = workers.getById(btn.dataset.id);
      if (!wrk) return;
      document.getElementById("workerEditId").value = wrk.id;
      document.getElementById("workerEditName").value = wrk.name;
      document.getElementById("workerEditArea").value = wrk.area;
      document.getElementById("workerEditEmail").value = wrk.email;
      document.getElementById("workerEditAlert").className = "auth-alert";
      workerEditOverlay.classList.add("is-open");
    });
  });

  // Event Listeners de Eliminación
  tbody.querySelectorAll('[data-action="delete-worker"]').forEach((btn) => {
    btn.addEventListener("click", () => {
      if (confirm("¿Desactivar/eliminar a este trabajador del recinto?")) {
        workers.remove(btn.dataset.id);
        renderWorkersTable();
        renderSchedulePlanner();
      }
    });
  });
}

// Modal Editar Trabajador - Cierre
document.getElementById("workerEditModalClose")?.addEventListener("click", () => workerEditOverlay.classList.remove("is-open"));
document.getElementById("workerEditModalCancel")?.addEventListener("click", () => workerEditOverlay.classList.remove("is-open"));

// Formulario Editar Trabajador - Submit
workerEditForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const alertEl = document.getElementById("workerEditAlert");
  const id = document.getElementById("workerEditId").value;
  const payload = {
    name: document.getElementById("workerEditName").value.trim(),
    area: document.getElementById("workerEditArea").value,
    email: document.getElementById("workerEditEmail").value.trim(),
  };

  try {
    workers.update(id, payload);
    alertEl.textContent = "Datos del trabajador actualizados con éxito.";
    alertEl.className = "auth-alert is-success";
    setTimeout(() => {
      workerEditOverlay.classList.remove("is-open");
      renderWorkersTable();
      renderSchedulePlanner();
    }, 500);
  } catch (err) {
    alertEl.textContent = err.message;
    alertEl.className = "auth-alert is-error";
  }
});

// Formulario Registrar Nuevo Trabajador - Submit
document.getElementById("workerForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const alertEl = document.getElementById("workerAlert");
  try {
    workers.create({
      name: document.getElementById("workerName").value.trim(),
      area: document.getElementById("workerArea").value,
      email: document.getElementById("workerEmail").value.trim(),
    });
    alertEl.textContent = "¡Trabajador registrado e incorporado al instante en la lista!";
    alertEl.className = "auth-alert is-success";
    document.getElementById("workerForm").reset();
    renderWorkersTable();
    renderSchedulePlanner();
  } catch (err) {
    alertEl.textContent = err.message;
    alertEl.className = "auth-alert is-error";
  }
});

document.getElementById("workerSubmitBtn")?.addEventListener("click", (e) => {
  const form = document.getElementById("workerForm");
  if (form && !e.defaultPrevented) {
    e.preventDefault();
    form.dispatchEvent(new Event("submit", { cancelable: true }));
  }
});

/* ---------------------------------------------------------------------- */
/* SECCIÓN 2: CALENDARIO DE TURNOS EXCLUSIVO                             */
/* ---------------------------------------------------------------------- */
document.getElementById("shiftForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const alertEl = document.getElementById("shiftAlert");
  const date = document.getElementById("shiftDate").value;
  const select = document.getElementById("shiftWorkerSelect");
  const selectedOpt = select ? select.options[select.selectedIndex] : null;
  const workerId = select ? select.value : "";
  const workerName = selectedOpt?.dataset?.name || selectedOpt?.textContent?.split(" (")[0] || "";
  const area = selectedOpt?.dataset?.area || "";
  const shiftType = document.getElementById("shiftTypeSelect")?.value || "";

  if (!workerId || !date) {
    alertEl.textContent = "Por favor selecciona un día y un trabajador.";
    alertEl.className = "auth-alert is-error";
    return;
  }

  shifts.assign({ workerId, workerName, area, date, shiftType });
  alertEl.textContent = `¡Turno '${shiftType}' asignado exitosamente para el ${date}!`;
  alertEl.className = "auth-alert is-success";
  renderSchedulePlanner();
});

document.getElementById("shiftSubmitBtn")?.addEventListener("click", (e) => {
  const form = document.getElementById("shiftForm");
  if (form && !e.defaultPrevented) {
    e.preventDefault();
    form.dispatchEvent(new Event("submit", { cancelable: true }));
  }
});

function renderSchedulePlanner() {
  const monthInput = document.getElementById("scheduleMonth");
  if (!monthInput) return;
  if (!monthInput.value) {
    const now = new Date();
    monthInput.value = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  }

  const [yearStr, monthStr] = monthInput.value.split("-");
  const year = Number(yearStr);
  const month = Number(monthStr);
  const daysInMonth = new Date(year, month, 0).getDate();

  const headerTr = document.getElementById("scheduleHeader");
  const tbody = document.getElementById("scheduleBody");

  let headerHtml = "<th>Trabajador</th><th>Área</th>";
  for (let d = 1; d <= daysInMonth; d++) {
    headerHtml += `<th style="text-align:center; font-size:0.75rem;">${d}</th>`;
  }
  headerTr.innerHTML = headerHtml;

  const wList = workers.getAll();
  if (!wList.length) {
    tbody.innerHTML = `<tr><td colspan="${daysInMonth + 2}" style="text-align:center; padding:18px; color:var(--text-soft);">Registra trabajadores en la sección de arriba para asignar turnos.</td></tr>`;
    return;
  }

  const allShifts = shifts.getAll();

  tbody.innerHTML = wList.map((w) => {
    let rowHtml = `<tr><td><strong>${w.name}</strong></td><td><span class="status-tag pending" style="font-size:0.74rem;">${w.area}</span></td>`;
    for (let d = 1; d <= daysInMonth; d++) {
      const dateIso = `${yearStr}-${String(monthStr).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const found = allShifts.find((s) => s.workerId === w.id && s.date === dateIso);
      const val = found?.shiftType || "Libre / Descanso";
      const shortVal = val.includes("Mañana") ? "M" : val.includes("Tarde") ? "T" : val.includes("Completo") ? "C" : "-";

      rowHtml += `
        <td style="padding:2px; text-align:center;">
          <select data-worker="${w.id}" data-worker-name="${w.name}" data-area="${w.area}" data-date="${dateIso}" class="shift-cell-select" style="font-size:0.75rem; padding:2px;">
            <option value="Mañana (12:30 - 16:30)" ${shortVal === "M" ? "selected" : ""}>M</option>
            <option value="Tarde (16:30 - 20:30)" ${shortVal === "T" ? "selected" : ""}>T</option>
            <option value="Día Completo (12:30 - 20:30)" ${shortVal === "C" ? "selected" : ""}>C</option>
            <option value="Libre / Descanso" ${shortVal === "-" ? "selected" : ""}>-</option>
          </select>
        </td>`;
    }
    rowHtml += "</tr>";
    return rowHtml;
  }).join("");

  tbody.querySelectorAll(".shift-cell-select").forEach((sel) => {
    sel.addEventListener("change", () => {
      shifts.assign({
        workerId: sel.dataset.worker,
        workerName: sel.dataset.workerName,
        area: sel.dataset.area,
        date: sel.dataset.date,
        shiftType: sel.value,
      });
    });
  });
}

document.getElementById("scheduleMonth")?.addEventListener("change", renderSchedulePlanner);

/* ---------------------------------------------------------------------- */
/* NOTIF BELL                                                              */
/* ---------------------------------------------------------------------- */
document.getElementById("notifBtn").addEventListener("click", () => {
  document.getElementById("statusFilter").value = "pending";
  applyFilters();
  document.getElementById("reservas").scrollIntoView({ behavior: "smooth", block: "start" });
});

/* ---------------------------------------------------------------------- */
/* SIDEBAR NAVIGATION / SCROLLSPY                                          */
/* ---------------------------------------------------------------------- */
document.querySelectorAll(".sidebar__link").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".sidebar__link").forEach((l) => l.classList.remove("is-active"));
    link.classList.add("is-active");
  });
});

/* ---------------------------------------------------------------------- */
/* REFRESH                                                                  */
/* ---------------------------------------------------------------------- */
function refreshAll() {
  renderStats();
  renderTodayAndUpcoming();
  renderCalendar();
  applyFilters();
  renderWorkersTable();
  renderSchedulePlanner();
}

renderCalendarWeekdays();
refreshAll();
