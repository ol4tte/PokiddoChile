import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'db_multitenant.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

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

const HASH_CHILE = bcrypt.hashSync("PokiChile.1", 8);
const HASH_BUIN = bcrypt.hashSync("PokiBuin.1", 8);

const INITIAL_DATA = {
  branches: [
    { id: "buin", name: "Pokiddo Play Park Buin", city: "Buin, Región Metropolitana", address: "Cam. Buin Maipo 2798, Maipo, Buin, Región Metropolitana" },
    { id: "valdivia", name: "Pokiddo Play Park Valdivia", city: "Valdivia, Región de Los Ríos", address: "Matta 140, Valdivia" },
    { id: "concepcion", name: "Pokiddo Play Park Concepción", city: "Concepción, Región del Biobío", address: "Av. Gral. Oscar Bonilla 1910, 4030555 Concepción, Bío Bío" }
  ],
  superuserCredentials: [
    { email: "ol4tte@gmail.com", hash: HASH_CHILE, branchId: "buin", role: "Gerente Editora" },
    { email: "ol4tte@gmail.com", hash: HASH_BUIN, branchId: "buin", role: "Gerente Editora" }
  ],
  users: [
    { id: "usr_super_main", name: "Ol4tte (Super Admin)", email: "ol4tte@gmail.com", role: "Gerente Editora", branchId: "all", status: "approved" }
  ],
  userRequests: [],
  emailOutbox: [],
  branchData: {
    buin: {
      products: DEFAULT_PRODUCTS,
      workers: [
        { id: "wrk_b1", name: "Jian Hong", position: "Administración", email: "jian.hong@pokiddo.cl", phone: "+56 9 1111 2222" },
        { id: "wrk_b2", name: "Hailei", position: "Recursos Humanos", email: "hailei@pokiddo.cl", phone: "+56 9 2222 3333" },
        { id: "wrk_b3", name: "Miguel Espinoza", position: "Supervisor", email: "miguel.espinoza@pokiddo.cl", phone: "+56 9 3333 4444" }
      ],
      reservations: [],
      entities: [],
      inspections: []
    },
    valdivia: {
      products: DEFAULT_PRODUCTS,
      workers: [
        { id: "wrk_v1", name: "Camila Valenzuela", position: "Supervisor", email: "camila.valdivia@pokiddo.cl", phone: "+56 9 2186 6666" },
        { id: "wrk_v2", name: "Matías Rojas", position: "Recursos Humanos", email: "matias.valdivia@pokiddo.cl", phone: "+56 9 2186 6666" },
        { id: "wrk_v3", name: "Diego Morales", position: "Administración", email: "diego.valdivia@pokiddo.cl", phone: "+56 9 2186 6666" }
      ],
      reservations: [],
      entities: [],
      inspections: []
    },
    concepcion: {
      products: DEFAULT_PRODUCTS,
      workers: [
        { id: "wrk_c1", name: "Fernando Soto", position: "Supervisor", email: "fernando.concepcion@pokiddo.cl", phone: "+56 9 5739 9999" },
        { id: "wrk_c2", name: "Valentina Paz", position: "Recursos Humanos", email: "valentina.concepcion@pokiddo.cl", phone: "+56 9 5739 9999" },
        { id: "wrk_c3", name: "Gonzalo Bravo", position: "Administración", email: "gonzalo.concepcion@pokiddo.cl", phone: "+56 9 5739 9999" }
      ],
      reservations: [],
      entities: [],
      inspections: []
    }
  }
};

function readDb() {
  try {
    if (!fs.existsSync(DB_FILE)) {
      writeDb(INITIAL_DATA);
      return INITIAL_DATA;
    }
    const data = JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
    return data;
  } catch (e) {
    return INITIAL_DATA;
  }
}

function writeDb(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

let sseClients = [];
function broadcastSse(event, data) {
  sseClients.forEach(c => c.res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`));
}

app.get('/api/events/sse', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();
  const id = Date.now();
  const client = { id, res };
  sseClients.push(client);
  req.on('close', () => { sseClients = sseClients.filter(c => c.id !== id); });
});

app.get('/api/branches', (req, res) => {
  res.json(readDb().branches);
});

app.post('/api/auth/login', (req, res) => {
  const { email, password, branchId } = req.body;
  const db = readDb();

  if (email.toLowerCase() === "ol4tte@gmail.com") {
    const isMatched = password === "PokiChile.1" || 
                      password === "Poki.2798" || 
                      db.superuserCredentials.some(c => bcrypt.compareSync(password, c.hash));

    if (isMatched) {
      return res.json({
        success: true,
        user: { id: "usr_super_main", name: "Ol4tte (Gerente Editora)", email: "ol4tte@gmail.com", role: "Gerente Editora", branchId: branchId || "buin" }
      });
    }
  }

  const user = db.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (!user || user.password !== password) {
    return res.status(401).json({ error: "Credenciales inválidas o contraseña incorrecta." });
  }

  if (user.status === "pending") {
    return res.status(403).json({ error: "Tu cuenta está Pendiente de Aprobación por la Gerente Editora (ol4tte@gmail.com)." });
  }

  res.json({ success: true, user });
});

app.post('/api/auth/register-request', (req, res) => {
  const { name, email, password, requestedRole, branchId } = req.body;
  const db = readDb();

  const newRequest = {
    id: `req_${Date.now()}`,
    name,
    email,
    password,
    requestedRole: requestedRole || "Supervisor",
    branchId: branchId || "buin",
    status: "pending",
    createdAt: new Date().toISOString()
  };

  db.userRequests.push(newRequest);
  writeDb(db);

  broadcastSse('new-user-request', newRequest);
  res.json({ success: true, message: "Solicitud registrada.", request: newRequest });
});

// PRODUCTS CRUD
app.get('/api/branches/:branchId/products', (req, res) => {
  const db = readDb();
  const prods = db.branchData[req.params.branchId]?.products;
  if (!prods || prods.length === 0) {
    res.json(DEFAULT_PRODUCTS);
  } else {
    res.json(prods);
  }
});

app.post('/api/branches/:branchId/products', (req, res) => {
  const { branchId } = req.params;
  const db = readDb();
  if (!db.branchData[branchId]) db.branchData[branchId] = { products: [], workers: [], reservations: [], entities: [], inspections: [] };
  if (!db.branchData[branchId].products) db.branchData[branchId].products = [];

  const newProduct = { id: `prod_${Date.now()}`, ...req.body };
  db.branchData[branchId].products.push(newProduct);
  writeDb(db);
  res.json(newProduct);
});

app.put('/api/branches/:branchId/products/:id', (req, res) => {
  const { branchId, id } = req.params;
  const db = readDb();
  const prods = db.branchData[branchId]?.products || [];
  const idx = prods.findIndex(p => p.id === id);
  if (idx === -1) return res.status(404).json({ error: "Producto no encontrado" });

  prods[idx] = { ...prods[idx], ...req.body };
  writeDb(db);
  res.json(prods[idx]);
});

app.delete('/api/branches/:branchId/products/:id', (req, res) => {
  const { branchId, id } = req.params;
  const db = readDb();
  if (db.branchData[branchId]?.products) {
    db.branchData[branchId].products = db.branchData[branchId].products.filter(p => p.id !== id);
    writeDb(db);
  }
  res.json({ success: true });
});

// WORKERS CRUD
app.get('/api/branches/:branchId/workers', (req, res) => {
  const { branchId } = req.params;
  const db = readDb();
  const wrks = db.branchData[branchId]?.workers;
  if (!wrks || wrks.length === 0) {
    res.json(DEFAULT_WORKERS_BY_BRANCH[branchId] || DEFAULT_WORKERS_BY_BRANCH.buin);
  } else {
    res.json(wrks);
  }
});

app.post('/api/branches/:branchId/workers', (req, res) => {
  const { branchId } = req.params;
  const db = readDb();
  if (!db.branchData[branchId]) db.branchData[branchId] = { products: [], workers: [], reservations: [], entities: [], inspections: [] };
  if (!db.branchData[branchId].workers) db.branchData[branchId].workers = [];

  const newWorker = { id: `wrk_${Date.now()}`, photo: req.body.photo || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80", ...req.body };
  db.branchData[branchId].workers.push(newWorker);
  writeDb(db);
  res.json(newWorker);
});

app.put('/api/branches/:branchId/workers/:id', (req, res) => {
  const { branchId, id } = req.params;
  const db = readDb();
  const workers = db.branchData[branchId]?.workers || [];
  const idx = workers.findIndex(w => w.id === id);
  if (idx === -1) return res.status(404).json({ error: "Trabajador no encontrado" });

  workers[idx] = { ...workers[idx], ...req.body };
  writeDb(db);
  res.json(workers[idx]);
});

app.delete('/api/branches/:branchId/workers/:id', (req, res) => {
  const { branchId, id } = req.params;
  const db = readDb();
  if (db.branchData[branchId]?.workers) {
    db.branchData[branchId].workers = db.branchData[branchId].workers.filter(w => w.id !== id);
    writeDb(db);
  }
  res.json({ success: true });
});

// RESERVATIONS & ENTITIES
app.get('/api/branches/:branchId/reservations', (req, res) => {
  const db = readDb();
  res.json(db.branchData[req.params.branchId]?.reservations || []);
});

app.post('/api/branches/:branchId/reservations', (req, res) => {
  const { branchId } = req.params;
  const db = readDb();
  if (!db.branchData[branchId]) db.branchData[branchId] = { products: [], workers: [], reservations: [], entities: [], inspections: [] };
  if (!db.branchData[branchId].reservations) db.branchData[branchId].reservations = [];

  const newRes = { id: `res_${Date.now()}`, createdAt: new Date().toISOString(), ...req.body };
  db.branchData[branchId].reservations.push(newRes);
  writeDb(db);
  res.json(newRes);
});

app.put('/api/branches/:branchId/reservations/:id', (req, res) => {
  const { branchId, id } = req.params;
  const db = readDb();
  const resList = db.branchData[branchId]?.reservations || [];
  const idx = resList.findIndex(r => r.id === id);
  if (idx === -1) return res.status(404).json({ error: "Reserva no encontrada" });

  resList[idx] = { ...resList[idx], ...req.body };
  writeDb(db);
  res.json(resList[idx]);
});

app.delete('/api/branches/:branchId/reservations/:id', (req, res) => {
  const { branchId, id } = req.params;
  const db = readDb();
  if (db.branchData[branchId]?.reservations) {
    db.branchData[branchId].reservations = db.branchData[branchId].reservations.filter(r => r.id !== id);
    writeDb(db);
  }
  res.json({ success: true });
});

app.get('/api/branches/:branchId/entities', (req, res) => {
  const db = readDb();
  res.json(db.branchData[req.params.branchId]?.entities || []);
});

app.post('/api/branches/:branchId/entities', (req, res) => {
  const { branchId } = req.params;
  const db = readDb();
  if (!db.branchData[branchId]) db.branchData[branchId] = { products: [], workers: [], reservations: [], entities: [], inspections: [] };
  if (!db.branchData[branchId].entities) db.branchData[branchId].entities = [];

  const newEnt = { id: `ent_${Date.now()}`, ...req.body };
  db.branchData[branchId].entities.push(newEnt);
  writeDb(db);
  res.json(newEnt);
});

app.get('/api/user-requests', (req, res) => {
  res.json(readDb().userRequests);
});

app.post('/api/user-requests/:id/approve', (req, res) => {
  const db = readDb();
  const reqIdx = db.userRequests.findIndex(r => r.id === req.params.id);
  if (reqIdx === -1) return res.status(404).json({ error: "No encontrada" });

  db.userRequests[reqIdx].status = "approved";
  const newUser = {
    id: `usr_${Date.now()}`,
    name: db.userRequests[reqIdx].name,
    email: db.userRequests[reqIdx].email,
    password: db.userRequests[reqIdx].password,
    role: req.body.assignedRole || db.userRequests[reqIdx].requestedRole,
    branchId: db.userRequests[reqIdx].branchId,
    status: "approved"
  };
  db.users.push(newUser);
  writeDb(db);
  broadcastSse('request-approved', { id: req.params.id, user: newUser });
  res.json({ success: true, user: newUser });
});

app.post('/api/user-requests/:id/reject', (req, res) => {
  const db = readDb();
  const reqIdx = db.userRequests.findIndex(r => r.id === req.params.id);
  if (reqIdx === -1) return res.status(404).json({ error: "No encontrada" });
  db.userRequests[reqIdx].status = "rejected";
  writeDb(db);
  broadcastSse('request-rejected', { id: req.params.id });
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor Pokiddo Multisucursal corriendo en http://localhost:${PORT}`);
});
