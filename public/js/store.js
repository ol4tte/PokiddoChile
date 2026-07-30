/**
 * STORE — Capa de Datos Multisucursal Pokiddo Chile
 * Buin | Valdivia | Concepción
 */

const API_BASE = "/api";

export const store = {
  getSelectedBranch() {
    return localStorage.getItem("pokiddo_selected_branch") || "buin";
  },

  setSelectedBranch(branchId) {
    localStorage.setItem("pokiddo_selected_branch", branchId);
  },

  async getBranches() {
    try {
      const res = await fetch(`${API_BASE}/branches`);
      return await res.json();
    } catch {
      return [
        { id: "buin", name: "Pokiddo Buin", city: "Buin, Región Metropolitana" },
        { id: "valdivia", name: "Pokiddo Valdivia", city: "Valdivia, Región de Los Ríos" },
        { id: "concepcion", name: "Pokiddo Concepción", city: "Concepción, Región del Biobío" }
      ];
    }
  },

  async login(email, password, branchId = "buin") {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, branchId })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Error al iniciar sesión");
    localStorage.setItem("pokiddo_session", JSON.stringify(data.user));
    if (data.user.branchId && data.user.branchId !== "all") {
      this.setSelectedBranch(data.user.branchId);
    }
    return data.user;
  },

  async requestAccount(formData) {
    const res = await fetch(`${API_BASE}/auth/register-request`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Error al registrar la solicitud");
    return data;
  },

  getCurrentUser() {
    try {
      const raw = localStorage.getItem("pokiddo_session");
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  logout() {
    localStorage.removeItem("pokiddo_session");
  },

  // PRODUCTS CRUD (Atracciones & Cafetería)
  async getBranchProducts(branchId = this.getSelectedBranch()) {
    try {
      const res = await fetch(`${API_BASE}/branches/${branchId}/products`);
      return await res.json();
    } catch {
      return [];
    }
  },

  async addProduct(branchId, productData) {
    const res = await fetch(`${API_BASE}/branches/${branchId}/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(productData)
    });
    return await res.json();
  },

  async updateProduct(branchId, id, productData) {
    const res = await fetch(`${API_BASE}/branches/${branchId}/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(productData)
    });
    return await res.json();
  },

  async deleteProduct(branchId, id) {
    const res = await fetch(`${API_BASE}/branches/${branchId}/products/${id}`, {
      method: "DELETE"
    });
    return await res.json();
  },

  // WORKERS CRUD (Personal & Encargados)
  async getBranchWorkers(branchId = this.getSelectedBranch()) {
    try {
      const res = await fetch(`${API_BASE}/branches/${branchId}/workers`);
      return await res.json();
    } catch {
      return [];
    }
  },

  async addBranchWorker(branchId, data) {
    const res = await fetch(`${API_BASE}/branches/${branchId}/workers`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    return await res.json();
  },

  async updateWorker(branchId, id, workerData) {
    const res = await fetch(`${API_BASE}/branches/${branchId}/workers/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(workerData)
    });
    return await res.json();
  },

  async deleteWorker(branchId, id) {
    const res = await fetch(`${API_BASE}/branches/${branchId}/workers/${id}`, {
      method: "DELETE"
    });
    return await res.json();
  },

  // RESERVATIONS & ENTITIES
  async getBranchReservations(branchId = this.getSelectedBranch()) {
    try {
      const res = await fetch(`${API_BASE}/branches/${branchId}/reservations`);
      return await res.json();
    } catch {
      return [];
    }
  },

  async addBranchReservation(branchId, data) {
    const res = await fetch(`${API_BASE}/branches/${branchId}/reservations`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    return await res.json();
  },

  async updateBranchReservation(branchId, id, data) {
    const res = await fetch(`${API_BASE}/branches/${branchId}/reservations/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    return await res.json();
  },

  async deleteBranchReservation(branchId, id) {
    const res = await fetch(`${API_BASE}/branches/${branchId}/reservations/${id}`, {
      method: "DELETE"
    });
    return await res.json();
  },

  async getBranchEntities(branchId = this.getSelectedBranch()) {
    try {
      const res = await fetch(`${API_BASE}/branches/${branchId}/entities`);
      return await res.json();
    } catch {
      return [];
    }
  },

  async addBranchEntity(branchId, data) {
    const res = await fetch(`${API_BASE}/branches/${branchId}/entities`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    return await res.json();
  },

  // USER APPROVALS
  async getUserRequests() {
    try {
      const res = await fetch(`${API_BASE}/user-requests`);
      return await res.json();
    } catch {
      return [];
    }
  },

  async approveUserRequest(id, assignedRole) {
    const res = await fetch(`${API_BASE}/user-requests/${id}/approve`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ assignedRole })
    });
    return await res.json();
  },

  async rejectUserRequest(id) {
    const res = await fetch(`${API_BASE}/user-requests/${id}/reject`, { method: "POST" });
    return await res.json();
  },

  subscribeEvents(onMessage) {
    if (typeof EventSource !== "undefined") {
      const eventSource = new EventSource(`${API_BASE}/events/sse`);
      eventSource.addEventListener("new-user-request", (e) => {
        onMessage({ type: "new-user-request", data: JSON.parse(e.data) });
      });
      return eventSource;
    }
    return null;
  }
};
