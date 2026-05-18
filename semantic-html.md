# Semantic HTML — Guía de un Senior Frontend

## ¿Por qué importa?

Un `<div>` no le dice nada al navegador ni a quien lee el código.  
Un `<article>` sí. Tres beneficios directos:

- **Accesibilidad** — los screen readers (NVDA, VoiceOver) usan elementos semánticos para navegar la página.
- **SEO** — Google entiende la jerarquía del contenido y pondera mejor los títulos dentro de `<article>` o `<main>`.
- **Mantenibilidad** — el HTML auto-documenta la intención; cualquier dev entiende la estructura sin leer CSS ni JS.

---

## Estructura de página

### `<header>`
Encabezado de la página **o** de una sección. Puede contener logo, nav, título principal.

```html
<header>
  <img src="logo.svg" alt="Deacero" />
  <nav>...</nav>
</header>
```

> ⚠️ Puede haber varios `<header>` en la página (uno por `<article>`, por ejemplo). No es solo "el header global".

---

### `<nav>`
Bloque de **navegación principal**. Solo úsalo para conjuntos de links de navegación, no para cualquier lista de links.

```html
<nav aria-label="Menú principal">
  <ul>
    <li><a href="/productos">Productos</a></li>
    <li><a href="/contacto">Contacto</a></li>
  </ul>
</nav>
```

> ✅ Usa `aria-label` cuando hay más de un `<nav>` en la página.

---

### `<main>`
Contenido **único y principal** de la página. Solo debe haber uno por documento. No va dentro de `<header>`, `<footer>` ni `<aside>`.

```html
<body>
  <header>...</header>
  <main>
    <!-- todo el contenido relevante de esta ruta -->
  </main>
  <footer>...</footer>
</body>
```

---

### `<aside>`
Contenido **relacionado pero secundario**: sidebar, notas, publicidad, links relacionados.

```html
<main>
  <article>...</article>
  <aside>
    <h2>Artículos relacionados</h2>
    <ul>...</ul>
  </aside>
</main>
```

---

### `<footer>`
Pie de página **o** de una sección. Puede contener copyright, links legales, contacto.

```html
<footer>
  <p>© 2026 Deacero. Todos los derechos reservados.</p>
  <nav aria-label="Footer">
    <a href="/privacidad">Privacidad</a>
    <a href="/terminos">Términos</a>
  </nav>
</footer>
```

---

## Contenido

### `<section>` vs `<article>`

| | `<section>` | `<article>` |
|---|---|---|
| **Pregunta clave** | ¿Es parte temática de algo mayor? | ¿Tiene sentido solo, fuera de contexto? |
| **Ejemplos** | Capítulo de una guía, tab de un dashboard | Post de blog, tarjeta de producto, comentario |
| **Regla** | Siempre lleva un `<h2>`–`<h6>` interno | Se puede sindicar (RSS, otro sitio) y sigue teniendo sentido |

```html
<!-- ✅ article: cada tarjeta tiene sentido por sí sola -->
<ul>
  <li>
    <article>
      <h2>Varilla Corrugada #4</h2>
      <p>Resistencia: 4,200 kg/cm²</p>
    </article>
  </li>
</ul>

<!-- ✅ section: divide el contenido de una página en bloques temáticos -->
<main>
  <section>
    <h2>Nuestros productos</h2>
    ...
  </section>
  <section>
    <h2>Por qué elegirnos</h2>
    ...
  </section>
</main>
```

---

### `<h1>`–`<h6>`

La jerarquía de headings es el esquema del documento. Reglas de oro:

- Un solo `<h1>` por página (el título principal).
- No saltes niveles: después de `<h2>` va `<h3>`, no `<h4>`.
- No uses headings para hacer texto grande — usa CSS para eso.

```html
<h1>Catálogo de Acero</h1>        <!-- 1 por página -->
  <h2>Productos laminados</h2>
    <h3>Varillas</h3>
    <h3>Perfiles</h3>
  <h2>Productos trefilados</h2>
    <h3>Alambre</h3>
```

---

### `<figure>` y `<figcaption>`
Contenido multimedia con su descripción asociada: imágenes, gráficas, fragmentos de código.

```html
<figure>
  <img src="planta-monterrey.jpg" alt="Planta Deacero Monterrey" />
  <figcaption>Vista aérea de la planta de Monterrey, 2025.</figcaption>
</figure>
```

---

### `<time>`
Fecha u hora legible por máquinas. El atributo `datetime` es el formato estándar; el contenido es lo que ve el usuario.

```html
<time datetime="2026-05-17">17 de mayo de 2026</time>
<time datetime="14:30">2:30 PM</time>
```

---

### `<strong>` vs `<em>`

| Elemento | Significa | Renderiza |
|---|---|---|
| `<strong>` | **Importancia fuerte**, advertencia | Negrita |
| `<em>` | *Énfasis*, cambio de entonación | Itálica |
| `<b>` | Texto visualmente diferente sin significado semántico | Negrita |
| `<i>` | Término técnico, nombre propio, voz alternativa | Itálica |

```html
<p>
  <strong>Atención:</strong> este producto requiere equipo de protección.
</p>
<p>
  El proceso se llama <em>trefilado</em>, no laminado.
</p>
```

---

### `<abbr>`
Abreviaciones o acrónimos. El `title` muestra el significado completo al hacer hover.

```html
<p>El límite de <abbr title="Resistencia a la Tensión">RT</abbr> es 5,000 kg/cm².</p>
```

---

### `<blockquote>` y `<cite>`

```html
<blockquote cite="https://deacero.com/mision">
  <p>Transformar el acero en soluciones que construyen el futuro de México.</p>
  <footer>— <cite>Misión Deacero</cite></footer>
</blockquote>
```

---

## Formularios

### `<fieldset>` y `<legend>`
Agrupa controles relacionados dentro de un formulario. Indispensable para grupos de radio buttons o checkboxes.

```html
<form>
  <fieldset>
    <legend>Tipo de producto</legend>
    <label><input type="radio" name="tipo" value="varilla" /> Varilla</label>
    <label><input type="radio" name="tipo" value="alambre" /> Alambre</label>
  </fieldset>
</form>
```

---

## `<button>` vs `<a>` — el error más común

| | `<button>` | `<a>` |
|---|---|---|
| **Usa cuando** | Ejecuta una **acción** (submit, abrir modal, toggle) | **Navega** a otra URL o ancla |
| **Problema de hacer al revés** | `<a href="#">` sin navegar confunde al screen reader | `<button>` con `onClick` para navegar no es indexable |

```html
<!-- ✅ -->
<button onClick={openModal}>Ver detalles</button>
<a href="/productos/varilla">Ver varilla</a>

<!-- ❌ -->
<a href="#" onClick={openModal}>Ver detalles</a>
<button onClick={() => navigate('/productos')}>Ver varilla</button>
```

> En React Router o Next.js, usa siempre `<Link>` (que renderiza `<a>`) para navegación.

---

## Anti-patrones comunes

### Div soup
```html
<!-- ❌ -->
<div class="header">
  <div class="nav">
    <div class="nav-item">Inicio</div>
  </div>
</div>

<!-- ✅ -->
<header>
  <nav>
    <a href="/">Inicio</a>
  </nav>
</header>
```

### Heading decorativo
```html
<!-- ❌ quiero texto grande, uso h3 -->
<h3 style="font-size: 12px; color: gray">Subtítulo decorativo</h3>

<!-- ✅ -->
<p class="text-sm text-gray-500">Subtítulo decorativo</p>
```

---

## Árbol de decisión rápido

```
¿Es navegación principal o secundaria?       → <nav>
¿Es el contenido único de esta ruta?         → <main>
¿Es contenido independiente y reutilizable?  → <article>
¿Es una sección temática de algo mayor?      → <section>
¿Es contenido relacionado pero secundario?   → <aside>
¿Es una acción (click, submit)?              → <button>
¿Lleva a otra URL?                           → <a>
¿Es una fecha?                               → <time>
¿Es texto importante?                        → <strong> / <em>
Si nada aplica                               → <div> (y está bien)
```

---

## En React / Next.js

Las reglas son las mismas. Diferencias prácticas:

```tsx
// next/link renderiza <a> — correcto para navegación
import Link from 'next/link'
<Link href="/productos">Ver catálogo</Link>

// Para acciones, siempre button
<button onClick={handleAddToCart}>Agregar al carrito</button>

// En Server Components puedes estructurar semánticamente sin JS extra
export default function Page() {
  return (
    <main>
      <header><h1>Catálogo</h1></header>
      <section>...</section>
    </main>
  )
}
```
