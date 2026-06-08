# 🌸 Para Anita — Página web de cumpleaños

Una página elegante y personal hecha con cariño, sin frameworks pesados y lista para personalizar.

---

## 📁 Estructura del proyecto

```
Anita/
├── index.html        ← Página principal (edita los textos aquí)
├── styles.css        ← Todos los estilos
├── script.js         ← Listas de fotos/textos y lógica
└── assets/
    ├── fotos/        ← Coloca aquí tus imágenes
    └── textos/       ← Coloca aquí tus archivos .txt
```

---

## 📷 Cómo agregar fotos

1. Copia tus imágenes dentro de `assets/fotos/`.  
   Formatos soportados: `.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`

2. Abre `script.js` y edita la lista `FOTOS`:

```js
const FOTOS = [
  "foto1.jpg",
  "foto_playa.jpg",
  "recuerdo_navidad.png",
];
```

> Si la lista está vacía, la galería mostrará tarjetas de ejemplo elegantes sin errores.

---

## 📄 Cómo agregar frases o poemas

1. Crea archivos `.txt` dentro de `assets/textos/`.  
   Puedes usar cualquier nombre: `frase_01.txt`, `poema_amor.txt`, etc.

2. Abre `script.js` y edita la lista `TEXTOS`:

```js
const TEXTOS = [
  "frase_01.txt",
  "poema_amor.txt",
  "carta_corta.txt",
];
```

> Si la lista está vacía, se mostrarán textos de ejemplo. Si un archivo no existe, se ignora sin errores.

---

## ✏️ Cómo editar los textos de la página

| Sección | Dónde editarlo |
|---------|---------------|
| Carta principal | `index.html` → sección `#carta` |
| Recuerdos (línea de tiempo) | `script.js` → array `RECUERDOS` |
| Mensaje de cierre | `index.html` → sección `#cierre` |
| Firma del remitente | `index.html` → `.carta-firma-nombre` y `.cierre-firma` |

---

## 🖥️ Cómo abrir la página localmente

**Opción A — Python (recomendado, para cargar los .txt con fetch):**

```bash
# En la carpeta Anita/
python3 -m http.server 8080
# Luego abre: http://localhost:8080
```

**Opción B — Node.js:**

```bash
npx serve .
# Luego abre la URL que aparece en consola
```

**Opción C — VS Code:**  
Instala la extensión **Live Server**, haz clic derecho en `index.html` → *Open with Live Server*.

> ⚠️ **Importante:** Abrir el archivo directamente con doble clic (`file://`) puede bloquear la carga de los `.txt` por restricciones del navegador. Usa siempre un servidor local.

---

## 🚀 Cómo publicar la página

### GitHub Pages

1. Sube la carpeta `Anita/` a un repositorio público en GitHub.
2. Ve a *Settings → Pages* del repositorio.
3. En *Source*, elige `Deploy from a branch` → `main` → `/ (root)`.
4. La URL estará disponible en pocos minutos: `https://tu-usuario.github.io/tu-repo/`

### Netlify (arrastrar y soltar)

1. Ve a [netlify.com](https://netlify.com) e inicia sesión.
2. En el dashboard, arrastra la carpeta `Anita/` completa al área de drop.
3. ¡Listo! Netlify genera una URL pública inmediatamente.

### Vercel

```bash
npx vercel
# Sigue las instrucciones en consola
```

---

## 🎨 Paleta de colores

| Nombre | Valor |
|--------|-------|
| Crema | `#fdf8f0` |
| Beige | `#f5ead8` |
| Rosa suave | `#f2d9d0` |
| Dorado | `#c9a96e` |
| Café | `#7c5c42` |
| Tinta | `#3a2e27` |

---

*Hecho con mucho cariño 🌸*
