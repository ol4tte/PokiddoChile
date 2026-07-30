import { auth } from "./store.js";
import { ICONS } from "./icons.js";

document.querySelectorAll("[data-icon]").forEach((el) => {
  if (ICONS[el.dataset.icon]) el.innerHTML = ICONS[el.dataset.icon];
});

if (auth.currentUser()) {
  window.location.href = "dashboard.html";
}

/* Tabs */
const tabs = document.querySelectorAll(".auth-tab");
const forms = { login: document.getElementById("loginForm"), register: document.getElementById("registerForm"), recover: document.getElementById("recoverForm") };

function activate(tabName) {
  tabs.forEach((t) => t.classList.toggle("is-active", t.dataset.tab === tabName));
  Object.entries(forms).forEach(([name, form]) => form.classList.toggle("is-active", name === tabName));
}
tabs.forEach((t) => t.addEventListener("click", () => activate(t.dataset.tab)));
document.getElementById("showRecover").addEventListener("click", (e) => { e.preventDefault(); activate("recover"); });
document.getElementById("backToLogin").addEventListener("click", (e) => { e.preventDefault(); activate("login"); });

/* Show/hide password */
document.querySelectorAll("[data-toggle-password]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const input = document.getElementById(btn.dataset.togglePassword);
    input.type = input.type === "password" ? "text" : "password";
  });
});

function setAlert(el, message, type) {
  el.textContent = message;
  el.className = `auth-alert is-${type}`;
}

/* Login */
forms.login.addEventListener("submit", async (e) => {
  e.preventDefault();
  const alertEl = document.getElementById("loginAlert");
  try {
    await auth.login({
      email: document.getElementById("loginEmail").value.trim(),
      password: document.getElementById("loginPassword").value,
    });
    window.location.href = "dashboard.html";
  } catch (err) {
    setAlert(alertEl, err.message, "error");
  }
});

/* Register */
forms.register.addEventListener("submit", async (e) => {
  e.preventDefault();
  const alertEl = document.getElementById("registerAlert");
  try {
    await auth.register({
      name: document.getElementById("registerName").value.trim(),
      email: document.getElementById("registerEmail").value.trim(),
      password: document.getElementById("registerPassword").value,
    });
    setAlert(alertEl, "Cuenta creada. Ahora puedes iniciar sesión.", "success");
    forms.register.reset();
    setTimeout(() => activate("login"), 900);
  } catch (err) {
    setAlert(alertEl, err.message, "error");
  }
});

/* Recover */
forms.recover.addEventListener("submit", (e) => {
  e.preventDefault();
  const alertEl = document.getElementById("recoverAlert");
  const email = document.getElementById("recoverEmail").value.trim();
  const res = auth.recoverPassword(email);
  setAlert(
    alertEl,
    `Se ha generado un token seguro de recuperación de contraseña (${res.token.slice(0, 18)}...). Si la cuenta existe, recibirás el enlace en tu correo.`,
    "success"
  );
  forms.recover.reset();
});
