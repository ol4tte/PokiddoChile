import { store } from "../../js/store.js";
import { formatCLP } from "../../js/config.js";

let currentUser = null;
let currentBranch = "buin";
let branchProducts = [];
let branchWorkers = [];
let branchReservations = [];
let branchEntities = [];
let userRequests = [];
let bitacoraCache = [];
let selectedCmsFilter = "ALL";
let selectedDateFilter = null;

let calCurrentYear = 2026;
let calCurrentMonth = 7; // 0-indexed: 7 = Agosto

const CHILEAN_HOLIDAYS = {
  "2026-01-01": "Año Nuevo",
  "2026-04-03": "Viernes Santo",
  "2026-04-04": "Sábado Santo",
  "2026-05-01": "Día del Trabajo",
  "2026-05-21": "Glorias Navales",
  "2026-06-29": "San Pedro y San Pablo",
  "2026-07-16": "Virgen del Carmen",
  "2026-08-15": "Asunción de la Virgen",
  "2026-09-18": "Independencia Nacional",
  "2026-09-19": "Glorias del Ejército",
  "2026-10-12": "Encuentro 2 Mundos",
  "2026-10-31": "Iglesias Evangélicas",
  "2026-11-01": "Todos los Santos",
  "2026-12-08": "Inmaculada Concepción",
  "2026-12-25": "Navidad"
};

const MONTH_NAMES = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];

async function initDashboard() {
  currentUser = store.getCurrentUser();
  if (!currentUser) {
    window.location.href = "login.html";
    return;
  }

  currentBranch = store.getSelectedBranch();
  const branchSel = document.getElementById("dashBranchSelector");
  if (branchSel) branchSel.value = currentBranch;

  document.getElementById("userName").textContent = currentUser.name;
  document.getElementById("userRole").textContent = currentUser.role;

  window.showSection = showSection;
  window.switchDashBranch = switchDashBranch;
  window.openWorkerModal = openWorkerModal;
  window.editWorker = editWorker;
  window.deleteWrk = deleteWrk;
  window.openProductModal = openProductModal;
  window.editProduct = editProduct;
  window.deleteProd = deleteProd;
  window.filterCMSCategory = filterCMSCategory;
  window.openNewReservationModal = openNewReservationModal;
  window.openEntityModal = openEntityModal;
  window.closeModal = closeModal;
  window.approveUserReq = approveUserReq;
  window.rejectUserReq = rejectUserReq;
  window.exportReservationsCSV = exportReservationsCSV;
  window.changeCalMonth = changeCalMonth;
  window.filterReservationsByDate = filterReservationsByDate;
  window.clearDateFilter = clearDateFilter;

  setupModalForms();

  document.getElementById("logoutBtn")?.addEventListener("click", () => {
    store.logout();
    window.location.href = "login.html";
  });

  bitacoraCache = JSON.parse(localStorage.getItem(`pokiddo_bitacora_${currentBranch}`) || "[]");

  await refreshBranchData();

  store.subscribeEvents((evt) => {
    if (evt.type === "new-user-request") {
      alert(`🔔 ¡NUEVA CUENTA REGISTRADA! Solicitud para ${evt.data.branchId.toUpperCase()}`);
      refreshBranchData();
    }
  });
}

function showSection(secId, btnEl) {
  document.querySelectorAll(".admin-section").forEach(s => s.style.display = "none");
  document.querySelectorAll(".nav-item button").forEach(b => b.classList.remove("active"));
  const target = document.getElementById(secId);
  if (target) target.style.display = "block";
  if (btnEl) btnEl.classList.add("active");
}

async function switchDashBranch(newBranchId) {
  currentBranch = newBranchId;
  store.setSelectedBranch(newBranchId);
  document.getElementById("activeBranchTag").textContent = `POKIDDO ${newBranchId.toUpperCase()}`;
  bitacoraCache = JSON.parse(localStorage.getItem(`pokiddo_bitacora_${currentBranch}`) || "[]");
  await refreshBranchData();
}

async function refreshBranchData() {
  branchProducts = await store.getBranchProducts(currentBranch);
  branchWorkers = await store.getBranchWorkers(currentBranch);
  branchReservations = await store.getBranchReservations(currentBranch);
  branchEntities = await store.getBranchEntities(currentBranch);
  userRequests = await store.getUserRequests();

  document.getElementById("kpiWorkers").textContent = `${branchWorkers.length} Operadores`;
  document.getElementById("kpiReservations").textContent = `${branchReservations.length} Reservas`;
  document.getElementById("kpiProducts").textContent = `${branchProducts.length} Productos`;

  renderAllBranchTables();
}

function renderAllBranchTables() {
  renderCMS();
  renderWorkers();
  renderChileanCalendar();
  renderReservations();
  renderEntities();
  renderRequests();
  renderBitacora();
}

function changeCalMonth(delta) {
  calCurrentMonth += delta;
  if (calCurrentMonth > 11) {
    calCurrentMonth = 0;
    calCurrentYear++;
  } else if (calCurrentMonth < 0) {
    calCurrentMonth = 11;
    calCurrentYear--;
  }
  renderChileanCalendar();
}

function renderChileanCalendar() {
  const titleText = `${MONTH_NAMES[calCurrentMonth]} ${calCurrentYear}`;

  const monthTitle = document.getElementById("calMonthTitle");
  const monthTitleSummary = document.getElementById("calMonthTitleSummary");
  if (monthTitle) monthTitle.textContent = titleText;
  if (monthTitleSummary) monthTitleSummary.textContent = titleText;

  const monthDaysGrid = document.getElementById("calMonthDays");
  const monthDaysGridSummary = document.getElementById("calMonthDaysSummary");

  const firstDay = new Date(calCurrentYear, calCurrentMonth, 1);
  const lastDay = new Date(calCurrentYear, calCurrentMonth + 1, 0);

  let firstDayIndex = (firstDay.getDay() + 6) % 7;
  const totalDays = lastDay.getDate();

  let html = "";

  for (let i = 0; i < firstDayIndex; i++) {
    html += `<div class="cal-day-cell other-month"></div>`;
  }

  for (let day = 1; day <= totalDays; day++) {
    const d = new Date(calCurrentYear, calCurrentMonth, day);
    const dayOfWeek = (d.getDay() + 6) % 7; // 5 = Saturday, 6 = Sunday

    const dateStr = `${calCurrentYear}-${String(calCurrentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const holidayName = CHILEAN_HOLIDAYS[dateStr];

    const isSat = dayOfWeek === 5;
    const isSun = dayOfWeek === 6;
    const isHol = Boolean(holidayName);

    const today = new Date();
    const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    const isToday = dateStr === todayStr;

    let classes = "cal-day-cell";
    if (isHol) classes += " is-holiday";
    else if (isSat) classes += " is-saturday";
    else if (isSun) classes += " is-sunday";

    if (isToday) classes += " is-today";

    if (selectedDateFilter === dateStr) {
      classes += " selected-date";
    }

    const resCount = branchReservations.filter(r => r.date === dateStr).length;

    html += `
      <div class="${classes}" onclick="filterReservationsByDate('${dateStr}')" title="${holidayName ? 'Feriado: ' + holidayName : 'Ver reservas de esta fecha'}">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span class="cal-day-num">${day}</span>
          ${isSat ? '<span style="font-size:0.7rem; font-weight:800; color:#854d0e;">SÁB</span>' : ''}
          ${isSun ? '<span style="font-size:0.7rem; font-weight:800; color:#6b21a8;">DOM</span>' : ''}
        </div>
        ${isHol ? `<span class="holiday-tag">🇨🇱 ${holidayName}</span>` : ''}
        ${resCount > 0 ? `<span class="res-count-badge">🎂 ${resCount} res</span>` : ''}
      </div>
    `;
  }

  if (monthDaysGrid) monthDaysGrid.innerHTML = html;
  if (monthDaysGridSummary) monthDaysGridSummary.innerHTML = html;
}

function filterReservationsByDate(dateStr) {
  selectedDateFilter = dateStr;
  renderChileanCalendar();
  renderReservations();
}

function clearDateFilter() {
  selectedDateFilter = null;
  renderChileanCalendar();
  renderReservations();
}

function filterCMSCategory(cat) {
  selectedCmsFilter = cat;
  renderCMS();
}

function renderCMS() {
  const tbody = document.getElementById("cmsTableBody");
  if (!tbody) return;

  let filtered = branchProducts;
  if (selectedCmsFilter !== "ALL") {
    filtered = branchProducts.filter(p => p.category === selectedCmsFilter || p.subCategory === selectedCmsFilter);
  }

  tbody.innerHTML = filtered.map(p => `
    <tr>
      <td><img src="${p.image}" alt="${p.name}" style="width:48px; height:48px; border-radius:10px; object-fit:cover;" /></td>
      <td><strong>${p.name}</strong></td>
      <td><span class="tag ${p.category === 'Cafetería' ? 'tag-reserved' : 'tag-pending'}">${p.category}</span></td>
      <td><span class="tag tag-confirmed" style="font-size:0.75rem;">${p.subCategory || p.category}</span></td>
      <td><strong style="color:var(--purple-brand); font-size:1.1rem;">${formatCLP(p.price)}</strong></td>
      <td>
        <button class="btn-csv" style="background:#e0e7ff; color:#3730a3;" onclick="editProduct('${p.id}')">✏️ Editar</button>
        <button class="btn-csv" style="background:#fee2e2; color:#ef4444; margin-left:6px;" onclick="deleteProd('${p.id}')">🗑️ Eliminar</button>
      </td>
    </tr>
  `).join("");
}

function openProductModal() {
  document.getElementById("productForm").reset();
  document.getElementById("prodEditId").value = "";
  document.getElementById("productModalTitle").textContent = "🎨 Registrar Producto / Cafetería";
  document.getElementById("productModal")?.classList.add("active");
}

function editProduct(id) {
  const p = branchProducts.find(x => x.id === id);
  if (!p) return;
  document.getElementById("prodEditId").value = p.id;
  document.getElementById("prodName").value = p.name;
  document.getElementById("prodCategory").value = p.category;
  document.getElementById("prodSubCategory").value = p.subCategory || "Cafés & Calientes";
  document.getElementById("prodPrice").value = p.price;
  document.getElementById("prodImage").value = p.image;
  document.getElementById("prodDesc").value = p.description || "";
  document.getElementById("productModalTitle").textContent = "✏️ Editar Producto / Cafetería";
  document.getElementById("productModal")?.classList.add("active");
}

async function deleteProd(id) {
  if (confirm("¿Estás seguro de eliminar este producto? Se quitará de la página pública.")) {
    await store.deleteProduct(currentBranch, id);
    refreshBranchData();
  }
}

function renderWorkers() {
  const tbody = document.getElementById("workersTableBody");
  if (!tbody) return;

  tbody.innerHTML = branchWorkers.map(w => `
    <tr>
      <td><img src="${w.photo || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'}" alt="${w.name}" style="width:40px; height:40px; border-radius:99px; object-fit:cover;" /></td>
      <td><strong>${w.name}</strong></td>
      <td>${w.email}</td>
      <td><span class="tag tag-confirmed">${w.position}</span></td>
      <td>${w.phone}</td>
      <td>
        <button class="btn-csv" style="background:#e0e7ff; color:#3730a3;" onclick="editWorker('${w.id}')">✏️ Editar</button>
        <button class="btn-csv" style="background:#fee2e2; color:#ef4444; margin-left:6px;" onclick="deleteWrk('${w.id}')">🗑️ Eliminar</button>
      </td>
    </tr>
  `).join("");
}

function openWorkerModal() {
  document.getElementById("workerForm").reset();
  document.getElementById("workEditId").value = "";
  document.getElementById("workerModalTitle").textContent = "👤 Registrar Empleado / Encargado";
  document.getElementById("workerModal")?.classList.add("active");
}

function editWorker(id) {
  const w = branchWorkers.find(x => x.id === id);
  if (!w) return;
  document.getElementById("workEditId").value = w.id;
  document.getElementById("workName").value = w.name;
  document.getElementById("workEmail").value = w.email;
  document.getElementById("workPosition").value = w.position;
  document.getElementById("workPhone").value = w.phone;
  document.getElementById("workPhoto").value = w.photo || "";
  document.getElementById("workerModalTitle").textContent = "✏️ Editar Encargado";
  document.getElementById("workerModal")?.classList.add("active");
}

async function deleteWrk(id) {
  if (confirm("¿Estás seguro de eliminar a este trabajador / encargado?")) {
    await store.deleteWorker(currentBranch, id);
    refreshBranchData();
  }
}

  window.updateResStatus = updateResStatus;
  window.editReservation = editReservation;
  window.deleteReservation = deleteReservation;

function updateResStatus(id, newStatus) {
  store.updateBranchReservation(currentBranch, id, { status: newStatus }).then(() => {
    refreshBranchData();
  });
}

function editReservation(id) {
  const r = branchReservations.find(x => x.id === id);
  if (!r) return;
  document.getElementById("resEditId").value = r.id;
  document.getElementById("resClient").value = r.client || "";
  document.getElementById("resChild").value = r.childName || "";
  document.getElementById("resAge").value = r.childAge || 8;
  document.getElementById("resPhone").value = r.phone || "";
  document.getElementById("resGuests").value = r.guests || 10;
  document.getElementById("resDate").value = r.date || new Date().toISOString().slice(0, 10);
  document.getElementById("resBlock").value = r.block || "12:30 – 14:30";
  document.getElementById("resStatus").value = r.status || "pending";
  document.getElementById("resModalTitle").textContent = "✏️ Editar Reserva de Cumpleaños";
  document.getElementById("reservationModal")?.classList.add("active");
}

async function deleteReservation(id) {
  if (confirm("¿Estás seguro de eliminar esta reserva de cumpleaños?")) {
    await store.deleteBranchReservation(currentBranch, id);
    refreshBranchData();
  }
}

function renderReservations() {
  const tbody = document.getElementById("reservationsTableBody");
  const filterLabel = document.getElementById("reservationsFilterLabel");
  if (!tbody) return;

  let list = branchReservations;
  if (selectedDateFilter) {
    list = branchReservations.filter(r => r.date === selectedDateFilter);
    if (filterLabel) filterLabel.textContent = `📅 Reservas filtradas para el día: ${selectedDateFilter}`;
  } else {
    if (filterLabel) filterLabel.textContent = `Mostrando todas las reservas de la sucursal ${currentBranch.toUpperCase()}`;
  }

  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:24px; opacity:0.7;">No hay reservas registradas ${selectedDateFilter ? 'para el ' + selectedDateFilter : 'en esta sucursal'}.</td></tr>`;
    return;
  }

  tbody.innerHTML = list.map(r => {
    return `
      <tr>
        <td><strong>${r.date}</strong></td>
        <td><strong style="color:var(--purple-brand);">${r.block}</strong></td>
        <td><strong>${r.client}</strong> (${r.childName || ''})<br/><span style="font-size:0.8rem; color:var(--text-muted);">${r.phone}</span></td>
        <td>${r.guests} Niños</td>
        <td>
          <select onchange="updateResStatus('${r.id}', this.value)" class="filter-select" style="font-weight:700; font-size:0.85rem; padding:4px 10px; border-radius:99px; ${r.status === 'confirmed' ? 'background:#dcfce7; color:#15803d; border-color:#22c55e;' : r.status === 'reserved' ? 'background:#fce7f3; color:#be185d; border-color:#ec4899;' : 'background:#fef08a; color:#854d0e; border-color:#eab308;'}">
            <option value="pending" ${r.status === 'pending' ? 'selected' : ''}>🟡 Pendiente (Solicitud)</option>
            <option value="reserved" ${r.status === 'reserved' ? 'selected' : ''}>🩷 Reservado (50% Abono)</option>
            <option value="confirmed" ${r.status === 'confirmed' ? 'selected' : ''}>🟢 Confirmado (100% Pagado)</option>
          </select>
        </td>
        <td>
          <button class="btn-csv" style="background:#e0e7ff; color:#3730a3;" onclick="editReservation('${r.id}')">✏️ Editar</button>
          <button class="btn-csv" style="background:#fee2e2; color:#ef4444; margin-left:4px;" onclick="deleteReservation('${r.id}')">🗑️</button>
        </td>
      </tr>
    `;
  }).join("");
}

function renderEntities() {
  const tbody = document.getElementById("entitiesTableBody");
  if (!tbody) return;
  tbody.innerHTML = branchEntities.map(e => `
    <tr>
      <td><strong>${e.name}</strong></td>
      <td><span class="tag tag-pending">${e.type}</span></td>
      <td>${e.rut}</td>
      <td><strong>${e.contact}</strong></td>
      <td>${e.phone}<br/><span style="font-size:0.8rem; color:var(--text-muted);">${e.email}</span></td>
      <td><strong style="color:var(--purple-brand);">${e.discount}</strong></td>
    </tr>
  `).join("");
}

function renderRequests() {
  const tbody = document.getElementById("requestsTableBody");
  const badge = document.getElementById("notifBadge");
  if (!tbody) return;

  const pending = userRequests.filter(r => r.status === "pending");
  if (badge) {
    if (pending.length > 0) {
      badge.textContent = pending.length;
      badge.style.display = "inline-block";
    } else {
      badge.style.display = "none";
    }
  }

  tbody.innerHTML = userRequests.map(r => `
    <tr>
      <td><strong>${r.name}</strong></td>
      <td>${r.email}</td>
      <td><strong style="color:var(--purple-brand);">${r.branchId.toUpperCase()}</strong></td>
      <td>${r.requestedRole}</td>
      <td><span class="tag ${r.status === 'approved' ? 'tag-confirmed' : 'tag-pending'}">${r.status}</span></td>
      <td>
        ${r.status === 'pending' ? `
          <button class="btn-csv" style="background:#dcfce7; color:#15803d;" onclick="approveUserReq('${r.id}')">[ Aceptar Cuenta ]</button>
          <button class="btn-csv" style="background:#fee2e2; color:#ef4444; margin-left:6px;" onclick="rejectUserReq('${r.id}')">[ Rechazar Cuenta ]</button>
        ` : `<span style="font-size:0.85rem; color:var(--text-muted);">Procesado</span>`}
      </td>
    </tr>
  `).join("");
}

async function approveUserReq(id) {
  await store.approveUserRequest(id, "Supervisor");
  refreshBranchData();
}

async function rejectUserReq(id) {
  await store.rejectUserRequest(id);
  refreshBranchData();
}

function openNewReservationModal() {
  document.getElementById("reservationForm")?.reset();
  document.getElementById("resEditId").value = "";
  document.getElementById("resDate").value = new Date().toISOString().slice(0, 10);
  document.getElementById("resModalTitle").textContent = "🎂 Registrar Nueva Reserva";
  document.getElementById("reservationModal")?.classList.add("active");
}
function openEntityModal() { document.getElementById("entityModal")?.classList.add("active"); }
function closeModal(id) { document.getElementById(id)?.classList.remove("active"); }

function setupModalForms() {
  document.getElementById("productForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const id = document.getElementById("prodEditId").value;
    const name = document.getElementById("prodName").value.trim();
    const category = document.getElementById("prodCategory").value;
    const subCategory = document.getElementById("prodSubCategory").value;
    const price = Number(document.getElementById("prodPrice").value);
    const image = document.getElementById("prodImage").value.trim();
    const description = document.getElementById("prodDesc").value.trim();

    if (id) {
      await store.updateProduct(currentBranch, id, { name, category, subCategory, price, image, description });
    } else {
      await store.addProduct(currentBranch, { name, category, subCategory, price, image, description });
    }
    closeModal("productModal");
    refreshBranchData();
  });

  document.getElementById("workerForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const id = document.getElementById("workEditId").value;
    const name = document.getElementById("workName").value.trim();
    const email = document.getElementById("workEmail").value.trim();
    const position = document.getElementById("workPosition").value.trim();
    const phone = document.getElementById("workPhone").value.trim();
    const photo = document.getElementById("workPhoto").value.trim();

    if (id) {
      await store.updateWorker(currentBranch, id, { name, email, position, phone, photo });
    } else {
      await store.addBranchWorker(currentBranch, { name, email, position, phone, photo });
    }
    closeModal("workerModal");
    refreshBranchData();
  });

  document.getElementById("reservationForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const id = document.getElementById("resEditId").value;
    const client = document.getElementById("resClient").value.trim();
    const childName = document.getElementById("resChild").value.trim();
    const childAge = Number(document.getElementById("resAge").value);
    const phone = document.getElementById("resPhone").value.trim();
    const guests = Number(document.getElementById("resGuests").value);
    const date = document.getElementById("resDate").value;
    const block = document.getElementById("resBlock").value;
    const status = document.getElementById("resStatus").value;

    if (id) {
      await store.updateBranchReservation(currentBranch, id, { client, childName, childAge, phone, guests, date, block, status });
    } else {
      await store.addBranchReservation(currentBranch, { client, childName, childAge, phone, guests, date, block, status });
    }
    closeModal("reservationModal");
    refreshBranchData();
  });

  document.getElementById("entityForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("entName").value.trim();
    const type = document.getElementById("entType").value;
    const rut = document.getElementById("entRut").value.trim();
    const contact = document.getElementById("entContact").value.trim();
    const phone = document.getElementById("entPhone").value.trim();
    const email = document.getElementById("entEmail").value.trim();
    const discount = document.getElementById("entDiscount").value.trim();

    await store.addBranchEntity(currentBranch, { name, type, rut, contact, phone, email, discount });
    closeModal("entityModal");
    refreshBranchData();
  });
}

function exportReservationsCSV() {
  let csv = "ID,Fecha,Bloque,Cliente,Cumpleanero,Telefono,Invitados,Estado\n";
  branchReservations.forEach(r => {
    csv += `"${r.id}","${r.date}","${r.block}","${r.client}","${r.childName || ''}","${r.phone}","${r.guests}","${r.status}"\n`;
  });

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `reservas_pokiddo_${currentBranch}_${Date.now()}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function renderBitacora() {
  const wrap = document.getElementById("bitacoraHistoryList");
  if (!wrap) return;
  if (bitacoraCache.length === 0) {
    wrap.innerHTML = `<p style="color:var(--text-muted);">No hay bitácoras en ${currentBranch.toUpperCase()}.</p>`;
    return;
  }
  wrap.innerHTML = bitacoraCache.map(b => `
    <div style="background:var(--bg-main); padding:14px; border-radius:14px; margin-bottom:10px;">
      <strong>${b.author} (${currentBranch.toUpperCase()})</strong> — <span style="font-size:0.8rem; color:var(--text-muted);">${b.date}</span>
      <p style="margin-top:4px;">${b.notes}</p>
    </div>
  `).join("");
}

document.addEventListener("DOMContentLoaded", initDashboard);
