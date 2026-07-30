const DEFAULT_PRODUCTS = [
  // ATRACCIONES
  { id: "prod_b1", name: "Trampolines Gigantes", price: 9990, category: "Atracciones", subCategory: "Atracciones", image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80", description: "Gran parque de camas elásticas de alto rebote para toda la familia." },
  { id: "prod_b2", name: "Muro de Escalada 8m", price: 7990, category: "Atracciones", subCategory: "Atracciones", image: "https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&w=800&q=80", description: "Desafío de escalada con arnés de seguridad auto-asegurado." },
  { id: "prod_b3", name: "Circuito Ninja Course", price: 8990, category: "Atracciones", subCategory: "Atracciones", image: "https://images.unsplash.com/photo-1517649763962-0c623266010b?auto=format&fit=crop&w=800&q=80", description: "Obstáculos de agilidad y equilibrio para futuros campeones ninja." },
  { id: "prod_b4", name: "Foam Pit (Piscina Esponjas)", price: 6990, category: "Atracciones", subCategory: "Atracciones", image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80", description: "Atrévete a saltar y caer suavemente en miles de cubos de espuma." },

  // CAFÉS Y INFUSIONES
  { id: "cafe_1", name: "Café Expreso Italiano", price: 2200, category: "Cafetería", subCategory: "Cafés & Calientes", image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80", description: "Café de grano recién molido 100% Arábica." },
  { id: "cafe_2", name: "Cappuccino Cremoso", price: 2800, category: "Cafetería", subCategory: "Cafés & Calientes", image: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80", description: "Espresso con abundante espuma de leche al vapor y un toque de cacao." },
  { id: "cafe_3", name: "Café Latte Especial", price: 2800, category: "Cafetería", subCategory: "Cafés & Calientes", image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=800&q=80", description: "Suave mezcla de espresso con leche cremosa." },
  { id: "cafe_4", name: "Mokaccino Chocolate", price: 3200, category: "Cafetería", subCategory: "Cafés & Calientes", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80", description: "Deliciosa combinación de café espresso, leche y sirope de chocolate artesanal." },
  { id: "cafe_5", name: "Té & Infusiones Gourmet", price: 1800, category: "Cafetería", subCategory: "Cafés & Calientes", image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80", description: "Variedad de tés en hebras, manzanilla, menta y té verde." },

  // BEBIDAS Y JUGOS
  { id: "beb_1", name: "Coca-Cola Sabor Original 500ml", price: 1800, category: "Cafetería", subCategory: "Bebidas & Jugos", image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80", description: "Bebida gaseosa helada 500ml en botella individual." },
  { id: "beb_2", name: "Coca-Cola Sin Azúcar 500ml", price: 1800, category: "Cafetería", subCategory: "Bebidas & Jugos", image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=800&q=80", description: "El sabor original de Coca-Cola pero 100% sin calorías." },
  { id: "beb_3", name: "Sprite Limón 500ml", price: 1800, category: "Cafetería", subCategory: "Bebidas & Jugos", image: "https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?auto=format&fit=crop&w=800&q=80", description: "Refrescante gaseosa de lima limón muy helada." },
  { id: "beb_4", name: "Agua Cachantun 500ml (Con/Sin Gas)", price: 1500, category: "Cafetería", subCategory: "Bebidas & Jugos", image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4e?auto=format&fit=crop&w=800&q=80", description: "Agua mineral purificada de vertiente." },
  { id: "beb_5", name: "Jugo Pulpy Naranja / Durazno 350ml", price: 1800, category: "Cafetería", subCategory: "Bebidas & Jugos", image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800&q=80", description: "Jugo con pulpa natural de fruta." },

  // SNACKS Y GOLOSINAS
  { id: "snk_1", name: "Doritos Nacho 170g", price: 2200, category: "Cafetería", subCategory: "Snacks & Golosinas", image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=800&q=80", description: "Tortillas de maíz tostadas sabor a queso nacho súper crujientes." },
  { id: "snk_2", name: "Papas Fritas Lays 180g", price: 2400, category: "Cafetería", subCategory: "Snacks & Golosinas", image: "https://images.unsplash.com/photo-1528751014936-863e6e7a319c?auto=format&fit=crop&w=800&q=80", description: "Papas fritas saladas corte americano crujientes." },
  { id: "snk_3", name: "Gomitas Ambrosoli Frugé / Ositos 100g", price: 1500, category: "Cafetería", subCategory: "Snacks & Golosinas", image: "https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?auto=format&fit=crop&w=800&q=80", description: "Exquisitas gomitas masticables sabor a frutas surtidas." },
  { id: "snk_4", name: "Suflés Cheetos Queso 120g", price: 1600, category: "Cafetería", subCategory: "Snacks & Golosinas", image: "https://images.unsplash.com/photo-1621447504864-d8686e12698c?auto=format&fit=crop&w=800&q=80", description: "Crujientes suflés horneados bañados en queso." },
  { id: "snk_5", name: "Ramitas Evercrisp Queso / Sal", price: 1500, category: "Cafetería", subCategory: "Snacks & Golosinas", image: "https://images.unsplash.com/photo-1613919113640-25732ec5e61f?auto=format&fit=crop&w=800&q=80", description: "Clásicas ramitas Evercrisp saladas o queso." }
];

const DEFAULT_WORKERS_BY_BRANCH = {
  buin: [
    { id: "wrk_b1", name: "Jian Hong", position: "Administración", email: "jian.hong@pokiddo.cl", phone: "+56 9 1111 2222", photo: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80" },
    { id: "wrk_b2", name: "Hailei", position: "Recursos Humanos", email: "hailei@pokiddo.cl", phone: "+56 9 2222 3333", photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" },
    { id: "wrk_b3", name: "Miguel Espinoza", position: "Supervisor de Turno", email: "miguel.espinoza@pokiddo.cl", phone: "+56 9 3333 4444", photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80" }
  ],
  valdivia: [
    { id: "wrk_v1", name: "Camila Valenzuela", position: "Administración", email: "camila.valdivia@pokiddo.cl", phone: "+56 9 2186 6666", photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80" },
    { id: "wrk_v2", name: "Matías Rojas", position: "Recursos Humanos", email: "matias.valdivia@pokiddo.cl", phone: "+56 9 2186 6666", photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80" },
    { id: "wrk_v3", name: "Diego Morales", position: "Supervisor de Turno", email: "diego.valdivia@pokiddo.cl", phone: "+56 9 2186 6666", photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80" }
  ],
  concepcion: [
    { id: "wrk_c1", name: "Fernando Soto", position: "Administración", email: "fernando.concepcion@pokiddo.cl", phone: "+56 9 5739 9999", photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80" },
    { id: "wrk_c2", name: "Valentina Paz", position: "Recursos Humanos", email: "valentina.concepcion@pokiddo.cl", phone: "+56 9 5739 9999", photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" },
    { id: "wrk_c3", name: "Gonzalo Bravo", position: "Supervisor de Turno", email: "gonzalo.concepcion@pokiddo.cl", phone: "+56 9 5739 9999", photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80" }
  ]
};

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
    try {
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
    } catch (err) {
      // Fallback para entornos estáticos como GitHub Pages (acepta cualquier intento de acceso)
      const cleanEmail = (email || "").toLowerCase().trim();
      const isSuper = cleanEmail.includes("ol4tte") || cleanEmail.includes("admin");
      const user = {
        id: isSuper ? "usr_super_main" : `usr_${Date.now()}`,
        name: isSuper ? "Ol4tte (Gerente Editora)" : (email.split("@")[0] || "Administrador"),
        email: email || "ol4tte@gmail.com",
        role: isSuper ? "Gerente Editora" : "Supervisor de Turno",
        branchId: branchId || "buin"
      };
      localStorage.setItem("pokiddo_session", JSON.stringify(user));
      this.setSelectedBranch(user.branchId);
      return user;
    }
  },

  async requestAccount(formData) {
    try {
      const res = await fetch(`${API_BASE}/auth/register-request`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error al registrar la solicitud");
      return data;
    } catch (err) {
      // Fallback para entornos estáticos (GitHub Pages) sin servidor Node.js
      const reqs = JSON.parse(localStorage.getItem("pokiddo_user_requests") || "[]");
      const newReq = {
        id: `req_${Date.now()}`,
        name: formData.name,
        email: formData.email,
        password: formData.password,
        requestedRole: formData.requestedRole || "Supervisor",
        branchId: formData.branchId || "buin",
        status: "pending",
        createdAt: new Date().toISOString()
      };
      reqs.push(newReq);
      localStorage.setItem("pokiddo_user_requests", JSON.stringify(reqs));
      return { success: true, message: "Solicitud registrada.", request: newReq };
    }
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
      const list = await res.json();
      return (list && list.length > 0) ? list : DEFAULT_PRODUCTS;
    } catch {
      return DEFAULT_PRODUCTS;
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
      const list = await res.json();
      return (list && list.length > 0) ? list : (DEFAULT_WORKERS_BY_BRANCH[branchId] || DEFAULT_WORKERS_BY_BRANCH.buin);
    } catch {
      return DEFAULT_WORKERS_BY_BRANCH[branchId] || DEFAULT_WORKERS_BY_BRANCH.buin;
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
      const list = await res.json();
      const local = JSON.parse(localStorage.getItem(`pokiddo_res_${branchId}`) || "[]");
      return [...list, ...local];
    } catch {
      return JSON.parse(localStorage.getItem(`pokiddo_res_${branchId}`) || "[]");
    }
  },

  async addBranchReservation(branchId, data) {
    try {
      const res = await fetch(`${API_BASE}/branches/${branchId}/reservations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      return await res.json();
    } catch {
      const local = JSON.parse(localStorage.getItem(`pokiddo_res_${branchId}`) || "[]");
      const newRes = { id: `res_${Date.now()}`, ...data, createdAt: new Date().toISOString() };
      local.push(newRes);
      localStorage.setItem(`pokiddo_res_${branchId}`, JSON.stringify(local));
      return newRes;
    }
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
