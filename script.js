/* ================================================================
   script.js — Anita
   ================================================================

   EDITA ESTAS LISTAS para personalizar la página:
   ================================================================ */

// Lista de fotos (deben estar en assets/fotos/)
const FOTOS = [
  "Anita.jpg",
  "Equipito.jpg",
  "Beibi.jpg",
  "Pollito_frisby.jpg",
  "Ojito.jpg",
  "Cerdito.jpg",
  "No_recuerdo.jpg",
  "Trio.jpg",
  "Fotico_IG.jpg",
  "Rainnnn.jpg",
  "Opaaaa.jpg",
  "Que_besha.jpg",
  "Espejito.jpg",
  "Pamco.jpg",
  "Fotico.jpg",
  "Ig.jpg"
];

// Lista de archivos de texto (deben estar en assets/textos/)
const TEXTOS = [
  "Frasecita.txt",
  "Otra_frasecita.txt",
  "Fraseciña.txt",
  "Poemita.txt",
  "Mensajito.txt",
  "Mensajito_final.txt",
];

/* ================================================================
   Contenido de ejemplo (se usa cuando FOTOS o TEXTOS están vacíos)
   ================================================================ */

const FOTOS_EJEMPLO = [
  { src: null, caption: "Un momento especial" },
  { src: null, caption: "Siempre en mi memoria" },
  { src: null, caption: "Esa risa" },
  { src: null, caption: "Juntas" },
];

const TEXTOS_EJEMPLO = [
  {
    nombre: "Una nota",
    texto: `Hay personas que llegan a tu vida\ny sin avisar, se quedan.\nTú eres de esas.`,
  },
  {
    nombre: "Un pensamiento",
    texto: `La amistad verdadera es esa que\nno necesita explicarse,\nsolo sentirse.`,
  },
  {
    nombre: "Para ti",
    texto: `Gracias por ser exactamente quien eres.\nPor las conversaciones que nunca terminan\ny los silencios que también dicen mucho.`,
  },
];

/* ================================================================
   Recuerdos (sección de línea de tiempo — editar directamente aquí)
   ================================================================ */

const RECUERDOS = [
  {
    etiqueta: "Un recuerdo",
    titulo: "El principio de todo, un simple balón",
    texto: "Hubo un entrenamiento en que todo comenzó. Y desde entonces, algo cambió.",
  },
  {
    etiqueta: "Una serie boba",
    titulo: "Anime",
    texto: "Hay personajes, frases, momentos que le cambian la vida a uno.",
  },
  {
    etiqueta: "Una conversación",
    titulo: "De esas que duran horas",
    texto: "Hablamos tanto que el tiempo se olvidó de existir. Y eso es todo lo que necesito decir.",
  },
  {
    etiqueta: "Un instante",
    titulo: "Cuando todo fue perfecto",
    texto: "No hace falta que sea grandioso para quedar grabado. A veces lo pequeño lo es todo.",
  },
  {
    etiqueta: "Siempre",
    titulo: "Lo que no cambia",
    texto: "Pase lo que pase, hay algo que permanece: saber que estás ahí.",
  },
];

/* ================================================================
   Código principal — no necesitas modificar nada debajo de aquí
   ================================================================ */

document.addEventListener("DOMContentLoaded", () => {
  initNav();
  initPortada();
  renderGaleria();
  renderFrases();
  renderRecuerdos();
  initLightbox();
  initScrollAnimations();
  initCarta();
});

/* --- Navegación --- */
function initNav() {
  const nav = document.getElementById("nav");
  const portadaHeight = window.innerHeight * 0.6;

  const observer = new IntersectionObserver(
    ([entry]) => {
      nav.classList.toggle("is-visible", !entry.isIntersecting);
    },
    { threshold: 0.1 }
  );

  const portada = document.getElementById("portada");
  if (portada) observer.observe(portada);
}

/* --- Portada --- */
function initPortada() {
  const btn = document.getElementById("btn-abrir");
  if (btn) {
    btn.addEventListener("click", () => {
      const carta = document.getElementById("carta");
      if (carta) {
        carta.scrollIntoView({ behavior: "smooth" });
      }
    });
  }
}

/* --- Fecha actual formateada --- */
function initCarta() {
  const fechaEl = document.getElementById("carta-fecha");
  if (!fechaEl) return;

  fechaEl.textContent = "8 de junio de 2026";
}

/* ----------------------------------------------------------------
   GALERÍA
   ---------------------------------------------------------------- */
function renderGaleria() {
  const grid = document.getElementById("galeria-grid");
  if (!grid) return;

  if (FOTOS.length === 0) {
    renderGaleriaPlaceholder(grid);
    return;
  }

  FOTOS.forEach((nombreArchivo, i) => {
    const card = document.createElement("div");
    card.className = "foto-card fade-in";
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", `Ver foto: ${nombreArchivo}`);

    const caption = nombreArchivo
      .replace(/\.[^/.]+$/, "")       // quitar extensión
      .replace(/[-_]/g, " ")          // guiones/guion bajo → espacio
      .replace(/\b\w/g, (c) => c.toUpperCase()); // capitalizar

    const img = document.createElement("img");
    img.src = `assets/fotos/${nombreArchivo}`;
    img.alt = caption;
    img.loading = i < 4 ? "eager" : "lazy";

    // Si la imagen falla, mostrar placeholder elegante
    img.onerror = () => {
      img.src = generarPlaceholderSVG(caption);
    };

    const capEl = document.createElement("div");
    capEl.className = "foto-caption";
    capEl.textContent = caption;

    card.appendChild(img);
    card.appendChild(capEl);

    // Abrir lightbox
    const abrirLightbox = () => openLightbox(img.src, caption);
    card.addEventListener("click", abrirLightbox);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        abrirLightbox();
      }
    });

    grid.appendChild(card);
  });
}

function renderGaleriaPlaceholder(grid) {
  const wrapper = document.createElement("div");
  wrapper.className = "galeria-placeholder fade-in";

  // Mostrar tarjetas de ejemplo con gradientes elegantes
  FOTOS_EJEMPLO.forEach((item) => {
    const card = document.createElement("div");
    card.className = "foto-card";
    card.style.cursor = "default";

    const img = document.createElement("img");
    img.src = generarPlaceholderSVG(item.caption);
    img.alt = item.caption;
    img.style.aspectRatio = "4/3";

    const capEl = document.createElement("div");
    capEl.className = "foto-caption";
    capEl.textContent = item.caption;

    card.appendChild(img);
    card.appendChild(capEl);
    wrapper.appendChild(card);
  });

  // Nota informativa
  const nota = document.createElement("div");
  nota.className = "galeria-placeholder";
  nota.innerHTML = `
    <div class="placeholder-icon">🌸</div>
    <p>Aquí aparecerán tus fotos.<br>
    Agrega los nombres de archivo en <code>script.js</code><br>
    y coloca las imágenes en <code>assets/fotos/</code></p>
  `;

  grid.appendChild(wrapper);
  grid.appendChild(nota);
}

/* --- Genera un SVG placeholder elegante --- */
function generarPlaceholderSVG(texto = "") {
  const colores = [
    ["#f5ead8", "#d4847a"],
    ["#fdf8f0", "#c9a96e"],
    ["#f2d9d0", "#b5635a"],
    ["#e8d5b0", "#7c5c42"],
  ];
  const [fondo, trazo] = colores[Math.floor(Math.random() * colores.length)];

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
    <rect width="400" height="300" fill="${fondo}"/>
    <circle cx="200" cy="130" r="40" fill="none" stroke="${trazo}" stroke-width="1" opacity="0.5"/>
    <line x1="180" y1="130" x2="220" y2="130" stroke="${trazo}" stroke-width="1" opacity="0.5"/>
    <line x1="200" y1="110" x2="200" y2="150" stroke="${trazo}" stroke-width="1" opacity="0.5"/>
    <text x="200" y="195" text-anchor="middle" font-family="Georgia, serif" font-size="13" fill="${trazo}" opacity="0.7" font-style="italic">${texto}</text>
  </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/* ----------------------------------------------------------------
   LIGHTBOX
   ---------------------------------------------------------------- */
function initLightbox() {
  const overlay = document.getElementById("lightbox");
  const closeBtn = document.getElementById("lightbox-close");

  if (!overlay) return;

  const cerrar = () => overlay.classList.remove("is-open");

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) cerrar();
  });

  if (closeBtn) closeBtn.addEventListener("click", cerrar);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay.classList.contains("is-open")) cerrar();
  });
}

function openLightbox(src, caption) {
  const overlay = document.getElementById("lightbox");
  const img = document.getElementById("lightbox-img");
  const cap = document.getElementById("lightbox-caption");

  if (!overlay || !img) return;

  img.src = src;
  img.alt = caption || "";
  if (cap) cap.textContent = caption || "";

  overlay.classList.add("is-open");
  overlay.focus();
}

/* ----------------------------------------------------------------
   FRASES Y POEMAS
   ---------------------------------------------------------------- */
async function renderFrases() {
  const grid = document.getElementById("frases-grid");
  if (!grid) return;

  if (TEXTOS.length === 0) {
    // Mostrar textos de ejemplo
    TEXTOS_EJEMPLO.forEach((item) => {
      grid.appendChild(crearFrasaCard(item.nombre, item.texto));
    });
    return;
  }

  // Cargar archivos .txt
  const promesas = TEXTOS.map(async (nombreArchivo) => {
    try {
      const resp = await fetch(`assets/textos/${nombreArchivo}`);
      if (!resp.ok) throw new Error(`No se pudo cargar ${nombreArchivo}`);
      const texto = await resp.text();
      const nombre = nombreArchivo
        .replace(/\.[^/.]+$/, "")
        .replace(/[-_]/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());
      return { nombre, texto: texto.trim() };
    } catch {
      return null;
    }
  });

  const resultados = await Promise.all(promesas);
  const validos = resultados.filter(Boolean);

  if (validos.length === 0) {
    TEXTOS_EJEMPLO.forEach((item) => {
      grid.appendChild(crearFrasaCard(item.nombre, item.texto));
    });
    return;
  }

  validos.forEach(({ nombre, texto }) => {
    grid.appendChild(crearFrasaCard(nombre, texto));
  });
}

function crearFrasaCard(nombre, texto) {
  const card = document.createElement("article");
  card.className = "frase-card fade-in";

  const nombreNormalizado = nombre.toLowerCase();

  if (
    nombreNormalizado.includes("poemita") ||
    nombreNormalizado.includes("mensajito")
  ) {
    card.classList.add("frase-card-wide");
  }

  if (nombreNormalizado.includes("poemita")) {
    card.classList.add("frase-card-poema");
  }

  const nombreEl = document.createElement("div");
  nombreEl.className = "frase-nombre";
  nombreEl.textContent = nombre;

  const textoEl = document.createElement("p");
  textoEl.className = "frase-texto";
  textoEl.textContent = texto;

  card.appendChild(nombreEl);
  card.appendChild(textoEl);
  return card;
}

/* ----------------------------------------------------------------
   RECUERDOS (LÍNEA DE TIEMPO)
   ---------------------------------------------------------------- */
function renderRecuerdos() {
  const linea = document.getElementById("recuerdos-linea");
  if (!linea) return;

  RECUERDOS.forEach((item) => {
    const el = document.createElement("div");
    el.className = "recuerdo-item";

    el.innerHTML = `
      <div class="recuerdo-etiqueta">${item.etiqueta}</div>
      <div class="recuerdo-titulo">${item.titulo}</div>
      <p class="recuerdo-texto">${item.texto}</p>
    `;

    linea.appendChild(el);
  });

  // Animar al entrar en vista
  const items = linea.querySelectorAll(".recuerdo-item");
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    { threshold: 0.2 }
  );

  items.forEach((item) => obs.observe(item));
}

/* ----------------------------------------------------------------
   ANIMACIONES DE ENTRADA (fade-in al hacer scroll)
   ---------------------------------------------------------------- */
function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  // Observar elementos estáticos con clase fade-in
  document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));

  // Observar también elementos dinámicos mediante MutationObserver
  const mutObs = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === 1) {
          if (node.classList.contains("fade-in")) observer.observe(node);
          node.querySelectorAll?.(".fade-in").forEach((el) => observer.observe(el));
        }
      });
    });
  });

  mutObs.observe(document.body, { childList: true, subtree: true });
}
