const defaultUser = { firstName: "Campesino", lastName: "Demo", email: "campesino@farmersdevs.com", password: "Campo123", role: "comprador", verification: "no aplica" };
const defaultProducer = { firstName: "María", lastName: "Cárdenas", email: "productor@farmersdevs.com", password: "Campo123", role: "productor", verification: "verificado", city: "Tunja" };
const defaultAdmin = { firstName: "Equipo", lastName: "FarmersDevs", email: "admin@farmersdevs.com", password: "Admin123", role: "administrador" };

// Cada producto agrupa varias ofertas verificadas. FarmersDevs no vende ni cobra: facilita el contacto directo.
const products = [
  { name: "Tomate chonto", unit: "por kilogramo", category: "verduras", image: 0, color: "#f5d7c9", offers: [{ city: "Bogotá", producer: "Luis Alberto Rojas", price: "$4.000 - $6.500", phone: "3005550184" }, { city: "Cali", producer: "Camilo Álvarez", price: "$4.500 - $7.000", phone: "3124429071" }, { city: "Medellín", producer: "Ana María Vélez", price: "$4.200 - $6.800", phone: "3018621395" }] },
  { name: "Papa criolla", unit: "por kilogramo", category: "verduras", image: 1, color: "#f1e2b8", offers: [{ city: "Tunja", producer: "Marta Cárdenas", price: "$5.000 - $8.000", phone: "3157102846" }, { city: "Bogotá", producer: "Luis Alberto Rojas", price: "$5.500 - $8.500", phone: "3005550184" }, { city: "Medellín", producer: "Ana María Vélez", price: "$6.000 - $9.000", phone: "3018621395" }] },
  { name: "Aguacate Hass", unit: "por kilogramo", category: "frutas", image: 2, color: "#d9e5b5", offers: [{ city: "Medellín", producer: "Ana María Vélez", price: "$7.000 - $11.000", phone: "3018621395" }, { city: "Cali", producer: "Camilo Álvarez", price: "$7.500 - $12.000", phone: "3124429071" }, { city: "Bogotá", producer: "Luis Alberto Rojas", price: "$8.000 - $12.500", phone: "3005550184" }] },
  { name: "Mango Tommy", unit: "por kilogramo", category: "frutas", image: 3, color: "#f9e1a9", offers: [{ city: "Cali", producer: "Camilo Álvarez", price: "$4.000 - $7.000", phone: "3124429071" }, { city: "Bogotá", producer: "Luis Alberto Rojas", price: "$4.500 - $7.500", phone: "3005550184" }, { city: "Medellín", producer: "Ana María Vélez", price: "$5.000 - $8.000", phone: "3018621395" }] },
  { name: "Zanahoria", unit: "por kilogramo", category: "verduras", image: 4, color: "#f8ddc2", offers: [{ city: "Bogotá", producer: "Luis Alberto Rojas", price: "$3.000 - $5.000", phone: "3005550184" }, { city: "Tunja", producer: "Marta Cárdenas", price: "$3.500 - $5.500", phone: "3157102846" }, { city: "Medellín", producer: "Ana María Vélez", price: "$4.000 - $6.000", phone: "3018621395" }] },
  { name: "Habichuela", unit: "por kilogramo", category: "verduras", image: 5, color: "#d7e6c4", offers: [{ city: "Medellín", producer: "Ana María Vélez", price: "$6.000 - $9.000", phone: "3018621395" }, { city: "Bogotá", producer: "Luis Alberto Rojas", price: "$6.500 - $9.500", phone: "3005550184" }, { city: "Cali", producer: "Camilo Álvarez", price: "$7.000 - $10.000", phone: "3124429071" }] },
  { name: "Panela artesanal", unit: "por libra", category: "granos", image: 6, color: "#ead6b7", offers: [{ city: "Cali", producer: "Camilo Álvarez", price: "$6.000 - $9.000", phone: "3124429071" }, { city: "Tunja", producer: "Marta Cárdenas", price: "$6.500 - $9.500", phone: "3157102846" }, { city: "Bogotá", producer: "Luis Alberto Rojas", price: "$7.000 - $10.000", phone: "3005550184" }] },
  { name: "Frijol rojo", unit: "por libra", category: "granos", image: 7, color: "#efd2cb", offers: [{ city: "Tunja", producer: "Marta Cárdenas", price: "$8.000 - $12.000", phone: "3157102846" }, { city: "Medellín", producer: "Ana María Vélez", price: "$8.500 - $12.500", phone: "3018621395" }, { city: "Bogotá", producer: "Luis Alberto Rojas", price: "$9.000 - $13.000", phone: "3005550184" }] },
  { name: "Lechuga crespa", unit: "por unidad", category: "verduras", image: 8, color: "#d9edd1", offers: [{ city: "Bogotá", producer: "Luis Alberto Rojas", price: "$2.500 - $4.000", phone: "3005550184" }, { city: "Cali", producer: "Camilo Álvarez", price: "$2.800 - $4.500", phone: "3124429071" }, { city: "Tunja", producer: "Marta Cárdenas", price: "$3.000 - $4.500", phone: "3157102846" }] }
];

const producers = [
  { name: "Luis Alberto Rojas", farm: "Huerta La Esperanza", city: "Bogotá", area: "Usme, Bogotá D.C.", phone: "300 555 0184", products: "Tomate, zanahoria y lechuga", initials: "LR", tone: "#d8e9bb" },
  { name: "Marta Cárdenas", farm: "Finca El Porvenir", city: "Tunja", area: "Soracá, Boyacá", phone: "315 710 2846", products: "Papa criolla y frijol", initials: "MC", tone: "#f6dfb1" },
  { name: "Camilo Álvarez", farm: "Semillas del Valle", city: "Cali", area: "Palmira, Valle del Cauca", phone: "312 442 9071", products: "Mango y panela", initials: "CA", tone: "#f6d8c5" },
  { name: "Ana María Vélez", farm: "El Roble Verde", city: "Medellín", area: "Santa Elena, Antioquia", phone: "301 862 1395", products: "Aguacate y habichuela", initials: "AV", tone: "#cfe5cd" }
];

document.addEventListener("DOMContentLoaded", () => {
  prepareDefaultUser();
  setupPasswordButtons();
  setupModal();
  setupLogin();
  setupRegister();
  setupDashboard();
  setupDemoMessages();
  setupAboutCarousel();
  setupPlanToggle();
});

function prepareDefaultUser() {
  if (!localStorage.getItem("farmersUser")) localStorage.setItem("farmersUser", JSON.stringify(defaultUser));
  if (!localStorage.getItem("farmersProducer")) localStorage.setItem("farmersProducer", JSON.stringify(defaultProducer));
  if (!localStorage.getItem("farmersAdmin")) localStorage.setItem("farmersAdmin", JSON.stringify(defaultAdmin));
}

function setupPasswordButtons() {
  document.querySelectorAll("[data-toggle-password]").forEach((button) => button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.togglePassword);
    input.type = input.type === "password" ? "text" : "password";
    button.textContent = input.type === "password" ? "Ver" : "Ocultar";
  }));
}

function setupModal() { const closeButton = document.getElementById("modalClose"); if (closeButton) closeButton.addEventListener("click", closeModal); }
function showModal(title, text) { document.getElementById("modalTitle").textContent = title; document.getElementById("modalText").textContent = text; document.getElementById("messageModal").classList.remove("hidden"); }
function closeModal() { document.getElementById("messageModal").classList.add("hidden"); }
function isValidEmail(email) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }
function clearErrors() { document.querySelectorAll(".field-error").forEach((item) => { item.textContent = ""; }); }
function setError(id, message) { const element = document.getElementById(`${id}Error`); if (element) element.textContent = message; }

function setupLogin() {
  const form = document.getElementById("loginForm"); if (!form) return;
  document.getElementById("forgotPassword").addEventListener("click", (event) => { event.preventDefault(); showModal("Recuperación", "En este prototipo esta opción queda planteada para una versión futura."); });
  form.addEventListener("submit", (event) => {
    event.preventDefault(); clearErrors();
    const email = document.getElementById("loginEmail").value.trim(); const password = document.getElementById("loginPassword").value.trim(); const users = [JSON.parse(localStorage.getItem("farmersUser")), JSON.parse(localStorage.getItem("farmersProducer")), JSON.parse(localStorage.getItem("farmersAdmin"))]; const user = users.find((item) => item && item.email === email);
    if (!email || !password) { setError("loginEmail", "Revisa los campos obligatorios."); showModal("Campos vacíos", "Debes escribir correo y contraseña."); return; }
    if (!isValidEmail(email)) { setError("loginEmail", "Correo inválido."); showModal("Correo inválido", "Ingresa un correo con formato correcto."); return; }
    if (!user || password !== user.password) { showModal("Datos incorrectos", "El correo o la contraseña no coinciden con un usuario registrado."); return; }
    localStorage.setItem("farmersSession", JSON.stringify(user)); showModal("Inicio de sesión exitoso", "Bienvenido a FarmersDevs."); setTimeout(() => { window.location.href = "dashboard.html"; }, 800);
  });
}

function setupRegister() {
  const form = document.getElementById("registerForm"); if (!form) return;
  const verificationGuide = document.getElementById("verificationGuide");
  document.querySelectorAll('input[name="role"]').forEach((option) => option.addEventListener("change", () => {
    verificationGuide.hidden = document.querySelector('input[name="role"]:checked').value !== "productor";
  }));
  form.addEventListener("submit", (event) => {
    event.preventDefault(); clearErrors();
    const selectedRole = document.querySelector('input[name="role"]:checked').value;
    const user = { firstName: document.getElementById("firstName").value.trim(), lastName: document.getElementById("lastName").value.trim(), documentNumber: document.getElementById("documentNumber").value.trim(), birthDate: document.getElementById("birthDate").value, email: document.getElementById("registerEmail").value.trim(), phone: document.getElementById("phone").value.trim(), password: document.getElementById("registerPassword").value.trim(), role: selectedRole, verification: selectedRole === "productor" ? "pendiente" : "no aplica" };
    const confirmPassword = document.getElementById("confirmPassword").value.trim(); let valid = true;
    if (!user.firstName) { setError("firstName", "Ingresa tus nombres."); valid = false; } if (!user.lastName) { setError("lastName", "Ingresa tus apellidos."); valid = false; }
    if (!/^\d{6,12}$/.test(user.documentNumber)) { setError("documentNumber", "Documento inválido."); valid = false; } if (!user.birthDate) { setError("birthDate", "Selecciona una fecha."); valid = false; }
    if (!isValidEmail(user.email)) { setError("registerEmail", "Correo inválido."); valid = false; } if (!/^\d{7,12}$/.test(user.phone)) { setError("phone", "Teléfono inválido."); valid = false; }
    if (user.password.length < 6) { setError("registerPassword", "Mínimo 6 caracteres."); valid = false; } if (user.password !== confirmPassword) { setError("confirmPassword", "Las contraseñas no coinciden."); valid = false; }
    if (!valid) { showModal("Revisa tu información", "Completa los campos obligatorios con datos válidos."); return; }
    localStorage.setItem("farmersUser", JSON.stringify(user));
    const message = selectedRole === "productor" ? "Tu cuenta fue creada. El perfil de productor queda pendiente de verificación antes de publicar productos." : "Tu perfil fue creado correctamente.";
    showModal("Registro exitoso", message); setTimeout(() => { window.location.href = "login.html"; }, 1200);
  });
}

function setupDashboard() {
  const welcome = document.getElementById("welcomeName"); if (!welcome) return;
  const session = JSON.parse(localStorage.getItem("farmersSession")) || JSON.parse(localStorage.getItem("farmersUser")); const fullName = `${session.firstName} ${session.lastName}`; const initial = session.firstName.charAt(0).toUpperCase();
  welcome.textContent = session.firstName; document.getElementById("welcomeGreeting").textContent = session.firstName; document.getElementById("profileName").textContent = fullName; document.getElementById("profileEmail").textContent = session.email; document.getElementById("avatarInitial").textContent = initial; document.getElementById("profileAvatar").textContent = initial;
  const userType = session.role === "productor" ? "Productor" : session.role === "administrador" ? "Administrador" : "Comprador";
  document.querySelector(".user-chip small").textContent = userType;
  if (session.role === "productor" && session.verification === "pendiente") showModal("Perfil en verificación", "Antes de publicar productos, se debe validar identidad, ubicación y evidencia de producción. Así se protege a compradores y productores.");
  document.getElementById("logoutBtn").addEventListener("click", () => { localStorage.removeItem("farmersSession"); window.location.href = "login.html"; });
  if (session.role === "administrador") {
    setupAdminDashboard();
  } else if (session.role === "productor") {
    setupProducerDashboard(session);
  } else {
    setupCatalog();
    setupViewNavigation();
    setupBuyerMembership();
  }
  setupFieldStories();
  const menu = document.getElementById("menuToggle"); if (menu) menu.addEventListener("click", () => document.getElementById("sidebar").classList.toggle("open"));
}

// Muestra un solo módulo del panel para que cada opción del menú tenga su propia vista.
function setupViewNavigation() {
  const views = {
    inicio: [".dashboard-hero", ".summary-grid", ".field-stories"],
    productos: [".market-section", ".producers-section"],
    contacto: [".contact-guide"],
    perfil: [".profile-panel"],
    buyerMemberships: [".buyer-memberships"]
  };
  const membershipLink = document.createElement("a");
  membershipLink.href = "#buyerMemberships";
  membershipLink.dataset.view = "buyerMemberships";
  membershipLink.innerHTML = "<span>✦</span> Mi membresía";
  document.getElementById("logoutBtn").before(membershipLink);
  const allSections = Object.values(views).flat().flatMap((selector) => Array.from(document.querySelectorAll(selector)));
  const openView = (view) => {
    allSections.forEach((section) => { section.hidden = !views[view].some((selector) => section.matches(selector)); });
    document.querySelectorAll(".sidebar-menu a[data-view]").forEach((link) => link.classList.toggle("active", link.dataset.view === view));
    document.getElementById("sidebar").classList.remove("open");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  document.querySelectorAll(".sidebar-menu a[data-view]").forEach((link) => link.addEventListener("click", (event) => { event.preventDefault(); openView(link.dataset.view); }));
  openView("inicio");
}

function getBuyerMembership() {
  return JSON.parse(localStorage.getItem("buyerMembership")) || { plan: "sin costo", limit: 1 };
}

function getBuyerVerification() {
  return localStorage.getItem("buyerVerification") || "sin verificar";
}

function setupBuyerMembership() {
  const status = document.getElementById("buyerTrustStatus");
  if (!status) return;
  const renderStatus = () => {
    const membership = getBuyerMembership(); const verified = getBuyerVerification() === "verificado";
    status.innerHTML = verified ? `<span>✓</span><p><strong>Comprador verificado</strong><br>Tu insignia de verificación se mostrará al productor cuando envíes una solicitud. Plan activo: ${membership.plan}.</p>` : `<span>!</span><p><strong>Cuenta sin verificar</strong><br>Los productores verán una alerta antes de aceptar tu solicitud. Plan activo: ${membership.plan}.</p>`;
    status.classList.toggle("is-verified", verified);
  };
  document.querySelectorAll(".choose-buyer-membership").forEach((button) => button.addEventListener("click", () => {
    const membership = button.dataset.plan === "ruta" ? { plan: "Ruta del Campo", limit: 20 } : { plan: "Ciudad", limit: 5 };
    localStorage.setItem("buyerMembership", JSON.stringify(membership));
    if (getBuyerVerification() === "sin verificar") localStorage.setItem("buyerVerification", "pendiente");
    renderStatus();
    showModal("Plan registrado", "En esta maqueta se registró tu interés. Tu cuenta queda pendiente de verificación administrativa antes de mostrar la insignia al productor.");
  }));
  renderStatus();
}

function sendContactRequest(producer) {
  const session = JSON.parse(localStorage.getItem("farmersSession")) || JSON.parse(localStorage.getItem("farmersUser"));
  const membership = getBuyerMembership();
  const requests = JSON.parse(localStorage.getItem("buyerContactRequests")) || [];
  const sentByBuyer = requests.filter((request) => request.buyerEmail === session.email).length;
  if (sentByBuyer >= membership.limit) { showModal("Límite de solicitudes alcanzado", `Tu plan ${membership.plan} permite ${membership.limit} solicitud${membership.limit === 1 ? "" : "es"}. Elige una membresía para contactar a más productores.`); return; }
  requests.push({ id: `contact-${Date.now()}`, buyerName: `${session.firstName} ${session.lastName}`, buyerEmail: session.email, buyerVerification: getBuyerVerification(), producerName: producer.name, producerFarm: producer.farm, createdAt: "Solicitud reciente" });
  localStorage.setItem("buyerContactRequests", JSON.stringify(requests));
  showModal("Solicitud enviada", `Tu solicitud fue enviada a ${producer.name}. El productor verá que tu cuenta está ${getBuyerVerification()}.`);
}

// Panel exclusivo para moderar solicitudes; los archivos reales requieren un servidor privado en producción.
function setupAdminDashboard() {
  document.body.classList.add("admin-mode");
  [".dashboard-hero", ".summary-grid", ".field-stories", ".market-section", ".producers-section", ".contact-guide", ".profile-panel", "#producerHome", "#producerProducts", "#producerProfile", "#producerMemberships"].forEach((selector) => {
    document.querySelectorAll(selector).forEach((section) => { section.hidden = true; });
  });
  const menu = document.querySelector(".sidebar-menu");
  menu.innerHTML = `<a class="active" href="#adminHome" data-admin-view="adminHome"><span>⌂</span> Resumen</a><a href="#adminRequests" data-admin-view="adminRequests"><span>✓</span> Verificar cuentas</a><button id="logoutBtn" type="button"><span>↗</span> Cerrar sesión</button>`;
  document.getElementById("logoutBtn").addEventListener("click", () => { localStorage.removeItem("farmersSession"); window.location.href = "login.html"; });

  const saved = JSON.parse(localStorage.getItem("farmerVerificationRequests"));
  const registered = JSON.parse(localStorage.getItem("farmersUser"));
  let requests = saved || [{ id: "maria-demo", type: "productor", name: "María Cárdenas", email: "productor@farmersdevs.com", city: "Tunja, Boyacá", status: "aprobada", submitted: "Solicitud demo", note: "Perfil de referencia verificado." }];
  if (registered && registered.role === "productor" && !requests.some((request) => request.email === registered.email)) {
    requests.unshift({ id: `request-${Date.now()}`, type: "productor", name: `${registered.firstName} ${registered.lastName}`, email: registered.email, city: "Ubicación pendiente de confirmar", status: "pendiente", submitted: "Carta, video y fotografías por revisar", note: "" });
  }
  if (registered && registered.role !== "productor" && getBuyerVerification() === "pendiente" && !requests.some((request) => request.type === "comprador" && request.email === registered.email)) {
    requests.unshift({ id: `buyer-${Date.now()}`, type: "comprador", name: `${registered.firstName} ${registered.lastName}`, email: registered.email, city: "Ciudad de residencia pendiente de confirmar", status: "pendiente", submitted: "Documento de identidad y datos de contacto por revisar", note: "" });
  }
  const persist = () => localStorage.setItem("farmerVerificationRequests", JSON.stringify(requests));
  const render = () => {
    const pending = requests.filter((request) => request.status === "pendiente").length;
    document.getElementById("pendingRequests").textContent = String(pending).padStart(2, "0");
    document.getElementById("approvedRequests").textContent = String(requests.filter((request) => request.status === "aprobada").length).padStart(2, "0");
    document.getElementById("verificationRequestList").innerHTML = requests.map((request) => { const buyer = request.type === "comprador"; return `<article class="verification-request"><div class="request-person"><span>${request.name.split(" ").map((item) => item[0]).slice(0, 2).join("")}</span><div><p class="request-status ${request.status}">${request.status}</p><h3>${request.name}</h3><p>${buyer ? "Comprador" : "Productor"} · ${request.email} · ${request.city}</p></div></div><div class="request-evidence"><strong>Evidencias requeridas</strong>${buyer ? "<span>✓ Documento de identidad</span><span>✓ Datos de contacto</span><span>✓ Ciudad de residencia</span>" : "<span>✓ Carta de solicitud</span><span>✓ Video de la finca</span><span>✓ Fotografías reales</span>"}<small>${request.submitted}</small></div><div class="request-decision"><label>Observación<textarea data-note="${request.id}" placeholder="Escribe una observación para la cuenta">${request.note || ""}</textarea></label><div><button type="button" class="request-correction" data-action="correccion" data-id="${request.id}">Solicitar corrección</button><button type="button" class="request-reject" data-action="rechazada" data-id="${request.id}">Rechazar</button><button type="button" class="request-approve" data-action="aprobada" data-id="${request.id}">Aprobar perfil</button></div></div></article>`; }).join("");
    document.querySelectorAll("[data-action]").forEach((button) => button.addEventListener("click", () => {
      const request = requests.find((item) => item.id === button.dataset.id);
      request.status = button.dataset.action;
      request.note = document.querySelector(`[data-note="${request.id}"]`).value.trim() || "Decisión registrada por administración.";
      if (request.email === defaultProducer.email) { const producer = JSON.parse(localStorage.getItem("farmersProducer")); producer.verification = request.status === "aprobada" ? "verificado" : "pendiente"; localStorage.setItem("farmersProducer", JSON.stringify(producer)); }
      if (registered && request.email === registered.email) { registered.verification = request.status === "aprobada" ? "verificado" : "pendiente"; localStorage.setItem("farmersUser", JSON.stringify(registered)); }
      if (request.type === "comprador") localStorage.setItem("buyerVerification", request.status === "aprobada" ? "verificado" : request.status);
      persist(); render(); showModal("Decisión guardada", `La solicitud de ${request.name} quedó ${request.status}.`);
    }));
  };
  const openAdminView = (id) => {
    ["adminHome", "adminRequests"].forEach((sectionId) => { document.getElementById(sectionId).hidden = sectionId !== id; });
    document.querySelectorAll("[data-admin-view]").forEach((link) => link.classList.toggle("active", link.dataset.adminView === id));
    document.getElementById("sidebar").classList.remove("open"); window.scrollTo({ top: 0, behavior: "smooth" });
  };
  document.querySelectorAll("[data-admin-view]").forEach((link) => link.addEventListener("click", (event) => { event.preventDefault(); openAdminView(link.dataset.adminView); }));
  persist(); render(); openAdminView("adminHome");
}

function setupProducerDashboard(session) {
  document.body.classList.add("producer-mode");
  [".dashboard-hero", ".summary-grid", ".field-stories", ".market-section", ".producers-section", ".contact-guide", ".profile-panel"].forEach((selector) => {
    document.querySelectorAll(selector).forEach((section) => { section.hidden = true; });
  });
  document.getElementById("producerHome").hidden = false;
  document.getElementById("producerWelcome").textContent = session.firstName;

  const menu = document.querySelector(".sidebar-menu");
  menu.innerHTML = `<a class="active" href="#producerHome" data-producer-view="producerHome"><span>⌂</span> Mi inicio</a><a href="#producerProducts" data-producer-view="producerProducts"><span>▦</span> Mis publicaciones</a><a href="#producerProfile" data-producer-view="producerProfile"><span>◎</span> Mi perfil de finca</a><a href="#producerContactRequests" data-producer-view="producerContactRequests"><span>✉</span> Solicitudes recibidas</a><a href="#producerMemberships" data-producer-view="producerMemberships"><span>✦</span> Planes de membresía</a><button id="logoutBtn" type="button"><span>↗</span> Cerrar sesión</button>`;
  document.getElementById("logoutBtn").addEventListener("click", () => { localStorage.removeItem("farmersSession"); window.location.href = "login.html"; });

  const defaultProfile = { farmName: "Finca El Porvenir", location: "Soracá, Boyacá", city: "Tunja", phone: "315 710 2846", delivery: "Acuerdo directo con comprador", description: "Producción campesina de papa criolla, frijol y hortalizas cultivadas con cuidado en Boyacá." };
  const defaultPublications = [
    { name: "Papa criolla", price: "$5.000 - $8.000/kg", unit: "Por kilogramo", city: "Tunja", availability: "Cosecha disponible esta semana", icon: "🥔" },
    { name: "Frijol rojo", price: "$8.000 - $12.000/libra", unit: "Por libra", city: "Tunja", availability: "Disponible por encargo", icon: "🫘" },
    { name: "Zanahoria fresca", price: "$3.500 - $5.500/kg", unit: "Por kilogramo", city: "Tunja", availability: "Cosecha en 5 días", icon: "🥕" }
  ];
  const profile = JSON.parse(localStorage.getItem("producerProfile")) || defaultProfile;
  let publications = JSON.parse(localStorage.getItem("producerPublications")) || defaultPublications;
  const persist = () => localStorage.setItem("producerPublications", JSON.stringify(publications));

  const renderProfile = () => {
    document.getElementById("farmNameDisplay").textContent = profile.farmName;
    document.getElementById("farmDescriptionDisplay").textContent = profile.description;
    document.getElementById("farmLocationDisplay").textContent = profile.location;
    document.getElementById("farmCityDisplay").textContent = profile.city;
    document.getElementById("farmPhoneDisplay").textContent = profile.phone;
    document.getElementById("farmDeliveryDisplay").textContent = profile.delivery;
    document.getElementById("producerCity").textContent = profile.city;
  };
  const renderPublications = () => {
    document.getElementById("producerProductCount").textContent = String(publications.length).padStart(2, "0");
    document.getElementById("producerProductGrid").innerHTML = publications.map((product, index) => {
      const visual = product.imageData ? `<img class="publication-photo" src="${product.imageData}" alt="Fotografía publicada de ${product.name}">` : `<span class="publication-icon">${product.icon || "🌱"}</span>`;
      return `<article class="publication-card">${visual}<div><span class="publication-city">⌖ ${product.city}</span><h3>${product.name}</h3><p>${product.availability}</p><strong>${product.price}</strong><small>${product.unit}</small></div><button class="edit-publication" data-index="${index}" type="button">Modificar</button></article>`;
    }).join("");
    document.querySelectorAll(".edit-publication").forEach((button) => button.addEventListener("click", () => openProductEditor(Number(button.dataset.index))));
  };
  const renderContactInbox = () => {
    const requests = JSON.parse(localStorage.getItem("buyerContactRequests")) || [];
    const list = document.getElementById("producerContactRequestList");
    if (!requests.length) { list.innerHTML = '<p class="empty-requests">Aún no tienes solicitudes. Cuando un comprador consulte tu perfil, aparecerá aquí su estado de verificación.</p>'; return; }
    list.innerHTML = requests.map((request) => `<article class="incoming-request ${request.buyerVerification === "verificado" ? "buyer-verified" : "buyer-unverified"}"><span class="request-badge">${request.buyerVerification === "verificado" ? "✓" : "!"}</span><div><p class="mini-label">${request.buyerVerification === "verificado" ? "COMPRADOR VERIFICADO" : "ALERTA: COMPRADOR SIN VERIFICAR"}</p><h3>${request.buyerName}</h3><p>Interesado en contactar a ${request.producerFarm}. ${request.createdAt}.</p></div><button type="button" class="review-contact-request">Revisar solicitud</button></article>`).join("");
    list.querySelectorAll(".review-contact-request").forEach((button) => button.addEventListener("click", () => showModal("Revisión de solicitud", "Antes de responder, valida el estado de verificación del comprador y acuerda la conversación por un canal seguro.")));
  };
  const productForm = document.getElementById("producerProductForm");
  const imageField = document.createElement("label");
  imageField.className = "field-wide photo-upload";
  imageField.innerHTML = 'Fotografía real del producto<input id="publicationImage" type="file" accept="image/png,image/jpeg,image/webp" required><small>Adjunta una fotografía propia, reciente y clara de la cosecha o producto.</small>';
  const evidenceField = document.createElement("label");
  evidenceField.className = "field-wide evidence-check";
  evidenceField.innerHTML = '<input id="publicationEvidence" type="checkbox" required> Declaro que la fotografía corresponde a mi producto o cosecha actual.';
  productForm.querySelector(".editor-fields").append(imageField, evidenceField);
  const publicationImage = document.getElementById("publicationImage");
  const publicationEvidence = document.getElementById("publicationEvidence");
  const closeProductEditor = () => { productForm.hidden = true; productForm.reset(); document.getElementById("editingProductIndex").value = ""; };
  const openProductEditor = (index = null) => {
    if (session.verification !== "verificado") { showModal("Cuenta pendiente de aprobación", "Aún no puedes publicar. El equipo de administración debe revisar tu carta, video, fotos y datos de ubicación."); return; }
    productForm.hidden = false;
    document.getElementById("productEditorTitle").textContent = index === null ? "Agregar producto" : "Modificar publicación";
    document.getElementById("editingProductIndex").value = index === null ? "" : String(index);
    publicationImage.required = index === null || !publications[index].imageData;
    if (index !== null) {
      const product = publications[index];
      document.getElementById("publicationName").value = product.name;
      document.getElementById("publicationPrice").value = product.price;
      document.getElementById("publicationUnit").value = product.unit;
      document.getElementById("publicationCity").value = product.city;
      document.getElementById("publicationAvailability").value = product.availability;
      publicationEvidence.checked = Boolean(product.imageData);
    }
    productForm.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  document.getElementById("openProductEditor").addEventListener("click", () => openProductEditor());
  document.getElementById("closeProductEditor").addEventListener("click", closeProductEditor);
  document.getElementById("cancelProductEditor").addEventListener("click", closeProductEditor);
  productForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const index = document.getElementById("editingProductIndex").value;
    if (!publicationEvidence.checked || (index === "" && !publicationImage.files[0])) { showModal("Fotografía obligatoria", "Para publicar debes adjuntar una foto real y declarar que corresponde a tu producto o cosecha."); return; }
    const product = { name: document.getElementById("publicationName").value.trim(), price: document.getElementById("publicationPrice").value.trim(), unit: document.getElementById("publicationUnit").value, city: document.getElementById("publicationCity").value, availability: document.getElementById("publicationAvailability").value.trim(), icon: "🌱" };
    const save = (imageData) => {
      if (imageData) product.imageData = imageData;
      if (index === "") publications.push(product); else publications[Number(index)] = { ...publications[Number(index)], ...product };
      persist(); renderPublications(); closeProductEditor(); showModal("Publicación guardada", "La información quedó actualizada en este prototipo.");
    };
    if (publicationImage.files[0]) { const reader = new FileReader(); reader.addEventListener("load", () => save(reader.result)); reader.readAsDataURL(publicationImage.files[0]); } else { save(null); }
  });

  const profileForm = document.getElementById("producerProfileForm");
  const closeProfileEditor = () => { profileForm.hidden = true; };
  document.getElementById("editProducerProfile").addEventListener("click", () => {
    profileForm.hidden = false;
    document.getElementById("farmNameInput").value = profile.farmName; document.getElementById("farmLocationInput").value = profile.location; document.getElementById("farmCityInput").value = profile.city; document.getElementById("farmPhoneInput").value = profile.phone; document.getElementById("farmDeliveryInput").value = profile.delivery; document.getElementById("farmDescriptionInput").value = profile.description;
  });
  document.getElementById("cancelProfileEditor").addEventListener("click", closeProfileEditor);
  profileForm.addEventListener("submit", (event) => {
    event.preventDefault();
    profile.farmName = document.getElementById("farmNameInput").value.trim(); profile.location = document.getElementById("farmLocationInput").value.trim(); profile.city = document.getElementById("farmCityInput").value.trim(); profile.phone = document.getElementById("farmPhoneInput").value.trim(); profile.delivery = document.getElementById("farmDeliveryInput").value.trim(); profile.description = document.getElementById("farmDescriptionInput").value.trim();
    localStorage.setItem("producerProfile", JSON.stringify(profile)); renderProfile(); closeProfileEditor(); showModal("Perfil actualizado", "Los datos de tu finca se actualizaron en este prototipo.");
  });
  document.querySelectorAll(".choose-membership").forEach((button) => button.addEventListener("click", () => showModal("Plan seleccionado", "En esta maqueta académica se registra la intención de elegir el plan. No se realiza ningún cobro real.")));
  const producerSections = ["producerHome", "producerProducts", "producerProfile", "producerContactRequests", "producerMemberships"];
  const openProducerView = (id) => {
    producerSections.forEach((sectionId) => { document.getElementById(sectionId).hidden = sectionId !== id; });
    document.querySelectorAll(".sidebar-menu a[data-producer-view]").forEach((link) => link.classList.toggle("active", link.dataset.producerView === id));
    document.getElementById("sidebar").classList.remove("open"); window.scrollTo({ top: 0, behavior: "smooth" });
  };
  document.querySelectorAll(".sidebar-menu a[data-producer-view]").forEach((link) => link.addEventListener("click", (event) => { event.preventDefault(); openProducerView(link.dataset.producerView); }));
  renderProfile(); renderPublications(); renderContactInbox(); openProducerView("producerHome");
}

function setupFieldStories() {
  const stories = [
    { label: "COMPRA CON CONFIANZA", title: "Conoce el origen de lo que eliges.", text: "En FarmersDevs no se realiza el pago en línea: contacta al productor verificado y acuerden cantidad, precio final y forma de entrega.", tile: "0" },
    { label: "PERFILES VERIFICADOS", title: "Detrás de cada oferta hay una historia real.", text: "Los productores envían su solicitud, fotografías y evidencia de cultivo. Solo los perfiles aprobados pueden publicar y compartir contacto.", tile: "2" },
    { label: "ACUERDOS DIRECTOS", title: "Tú eliges dónde y cómo recibir.", text: "Filtra por ciudad, compara opciones y conversa directamente con el productor para definir disponibilidad y envío.", tile: "3" }
  ];
  const title = document.getElementById("storyTitle"); if (!title) return;
  let current = 0;
  const show = (index) => {
    current = index;
    document.getElementById("storyLabel").textContent = stories[index].label;
    title.textContent = stories[index].title;
    document.getElementById("storyText").textContent = stories[index].text;
    const tile = Number(stories[index].tile);
    document.getElementById("storyVisual").style.backgroundPosition = `center, ${(tile % 3) * 50}% ${Math.floor(tile / 3) * 50}%`;
    document.querySelectorAll(".story-dots button").forEach((dot, dotIndex) => dot.classList.toggle("active", dotIndex === index));
  };
  document.getElementById("storyNext").addEventListener("click", () => show((current + 1) % stories.length));
  document.querySelectorAll(".story-dots button").forEach((dot) => dot.addEventListener("click", () => show(Number(dot.dataset.story))));
  document.getElementById("supportBtn").addEventListener("click", () => showModal("Recomendaciones de contacto", "Verifica que el perfil esté aprobado, conversa con el productor por los canales mostrados, acuerda el precio final y define la entrega antes de realizar cualquier pago."));
  show(0);
  setInterval(() => show((current + 1) % stories.length), 6500);
}

function setupAboutCarousel() {
  const image = document.getElementById("aboutImage");
  if (!image) return;
  const slides = [
    { label: "SIEMBRA CON PROPÓSITO", title: "El campo es el origen de todo.", text: "Cada producto comienza con el trabajo diario de personas que cuidan la tierra y hacen posible que los alimentos lleguen a nuestras mesas." },
    { label: "COSECHAS LOCALES", title: "La producción campesina merece visibilidad.", text: "FarmersDevs permite que los productores compartan qué cultivan, desde dónde lo hacen y en qué ciudades pueden atender a los compradores." },
    { label: "CONTACTO DIRECTO", title: "Menos intermediarios, más conversación.", text: "La plataforma conecta a las personas para que acuerden directamente la cantidad, el precio final y la forma de entrega que mejor les funcione." },
    { label: "COMUNIDAD Y CONFIANZA", title: "Una red construida entre todos.", text: "Los perfiles de productores pasan por un proceso de verificación para aportar mayor confianza y respaldar la relación directa con el comprador." }
  ];
  let current = 0;
  const show = (index) => {
    current = index;
    const x = (index % 2) * 100;
    const y = Math.floor(index / 2) * 100;
    image.style.backgroundPosition = `${x}% ${y}%`;
    document.getElementById("aboutLabel").textContent = slides[index].label;
    document.getElementById("aboutTitle").textContent = slides[index].title;
    document.getElementById("aboutText").textContent = slides[index].text;
    document.querySelectorAll(".about-dots button").forEach((dot, dotIndex) => dot.classList.toggle("active", dotIndex === index));
  };
  document.getElementById("aboutNext").addEventListener("click", () => show((current + 1) % slides.length));
  document.querySelectorAll(".about-dots button").forEach((dot) => dot.addEventListener("click", () => show(Number(dot.dataset.slide))));
  show(0);
  setInterval(() => show((current + 1) % slides.length), 6000);
}

function setupPlanToggle() {
  const producerPlans = document.getElementById("producerPlans");
  if (!producerPlans) return;
  const buyerPlans = document.getElementById("buyerPlans");
  document.querySelectorAll("[data-plan-role]").forEach((button) => button.addEventListener("click", () => {
    const showProducer = button.dataset.planRole === "productor";
    producerPlans.hidden = !showProducer;
    buyerPlans.hidden = showProducer;
    document.querySelectorAll("[data-plan-role]").forEach((item) => item.classList.toggle("active", item === button));
  }));
}

function setupCatalog() {
  const search = document.getElementById("productSearch"); const city = document.getElementById("cityFilter"); let category = "todos";
  const render = () => { const query = search.value.trim().toLowerCase(); const selectedCity = city.value; const filtered = products.filter((product) => (category === "todos" || product.category === category) && (selectedCity === "todas" || product.offers.some((offer) => offer.city === selectedCity)) && `${product.name} ${product.offers.map((offer) => `${offer.city} ${offer.producer}`).join(" ")}`.toLowerCase().includes(query)); renderProducts(filtered, selectedCity); renderProducers(selectedCity); };
  document.querySelectorAll(".filter-button").forEach((button) => button.addEventListener("click", () => { document.querySelectorAll(".filter-button").forEach((item) => item.classList.remove("active")); button.classList.add("active"); category = button.dataset.filter; render(); }));
  search.addEventListener("input", render); city.addEventListener("change", render); render();
}

function renderProducts(list, selectedCity) {
  const grid = document.getElementById("productGrid");
  if (!list.length) { grid.innerHTML = '<p class="empty-products">No encontramos productos con esos filtros. Prueba otra ciudad o categoría.</p>'; return; }
  grid.innerHTML = list.map((product) => {
    const x = (product.image % 3) * 50;
    const y = Math.floor(product.image / 3) * 50;
    const offers = selectedCity === "todas" ? product.offers : product.offers.filter((offer) => offer.city === selectedCity);
    const min = offers.map((offer) => Number(offer.price.match(/\d[\d.]*/)[0].replaceAll(".", ""))).reduce((lowest, value) => Math.min(lowest, value));
    const cities = product.offers.map((offer) => offer.city).join(" · ");
    return `<article class="product-card"><div class="product-visual" style="--tone:${product.color};background-position:${x}% ${y}%"><span class="product-tag">${offers.length} oferta${offers.length > 1 ? "s" : ""}</span></div><div class="product-info"><small>${cities}</small><h3>${product.name}</h3><div class="product-bottom"><span><strong>Desde $${min.toLocaleString("es-CO")}</strong><small>${product.unit}</small></span><button class="add-product" data-product="${product.name}" aria-label="Ver productores de ${product.name}">Ver</button></div></div></article>`;
  }).join("");
  grid.querySelectorAll(".add-product").forEach((button) => button.addEventListener("click", () => showProductOffers(button.dataset.product, selectedCity)));
}

function showProductOffers(productName, selectedCity) {
  const product = products.find((item) => item.name === productName);
  const offers = selectedCity === "todas" ? product.offers : product.offers.filter((offer) => offer.city === selectedCity);
  const title = document.getElementById("modalTitle"); const text = document.getElementById("modalText");
  title.textContent = `${product.name} disponible en`;
  text.innerHTML = `<p class="offer-intro">Revisa el perfil y envía una solicitud. El productor decidirá si comparte su contacto.</p><div class="offer-list">${offers.map((offer) => `<article><span>⌖</span><div><strong>${offer.city}</strong><small>✓ Productor verificado · ${offer.producer} · ${offer.price} ${product.unit}</small></div><button class="offer-request" data-producer="${offer.producer}" type="button">Solicitar contacto</button></article>`).join("")}</div>`;
  document.getElementById("messageModal").classList.remove("hidden");
  text.querySelectorAll(".offer-request").forEach((button) => button.addEventListener("click", () => { const producer = producers.find((item) => item.name === button.dataset.producer); if (producer) sendContactRequest(producer); }));
}

function renderProducers(city) {
  const list = city === "todas" ? producers : producers.filter((producer) => producer.city === city); const grid = document.getElementById("producerGrid");
  grid.innerHTML = list.map((producer) => `<article class="producer-card"><div class="producer-top"><span class="producer-avatar" style="background:${producer.tone}">${producer.initials}</span><div><span class="verified">✓ Productor verificado</span><h3>${producer.name}</h3><p>${producer.farm}</p></div></div><div class="producer-meta"><p>⌖ <strong>${producer.city}</strong> · ${producer.area}</p><p>♧ ${producer.products}</p></div><div class="producer-actions"><button class="view-producer" data-producer="${producer.name}" type="button">Ver perfil</button><button class="contact-button request-contact" data-producer="${producer.name}" type="button">Solicitar contacto</button></div></article>`).join("");
  grid.querySelectorAll(".view-producer").forEach((button) => button.addEventListener("click", () => { const producer = producers.find((item) => item.name === button.dataset.producer); showModal(`${producer.farm}`, `✓ Productor verificado. ${producer.name} produce ${producer.products} en ${producer.area}. Antes de contactarlo, envía una solicitud para que pueda revisar tu perfil.`); }));
  grid.querySelectorAll(".request-contact").forEach((button) => button.addEventListener("click", () => { const producer = producers.find((item) => item.name === button.dataset.producer); sendContactRequest(producer); }));
}

function setupDemoMessages() { const demo = new URLSearchParams(window.location.search).get("demo"); if (demo === "error") showModal("Campos vacíos", "Debes completar los campos obligatorios del formulario."); if (demo === "registro-ok") showModal("Registro exitoso", "El usuario fue registrado correctamente."); if (demo === "login-ok") showModal("Inicio de sesión exitoso", "Bienvenido a FarmersDevs."); }
