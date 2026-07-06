# PRD — Portafolio Personal (Next.js + Framer Motion)

## 1. Resumen del proyecto

Portafolio personal de una sola página (one-page), **mobile-first**, con animaciones fluidas y foco absoluto en **velocidad de carga**. Se despliega en **Vercel** desde un repositorio de **GitHub**.

**Filosofía de diseño:** simple, rápido, moderno. Cada animación debe sentirse premium sin sacrificar performance, especialmente en dispositivos móviles de gama media/baja.

---

## 2. Stack técnico

| Capa | Tecnología | Por qué |
|---|---|---|
| Framework | **Next.js 14+ (App Router)** | SSG nativo, `next/image`, `next/font`, deploy zero-config en Vercel, code splitting automático |
| Lenguaje | **TypeScript** | Seguridad de tipos, escalabilidad del código |
| Estilos | **Tailwind CSS** | Utility-first, purga de CSS no usado, consistencia con variables dinámicas |
| Animaciones | **Framer Motion** | `whileHover`, `useScroll`, `AnimatePresence`, físicas de spring |
| Formulario | React Hook Form + Zod (validación) → redirección a WhatsApp con mensaje prellenado (`wa.me`) | Sin backend, sin costos, sin latencia de servidor |
| Fonts | `next/font` (Google Fonts self-hosted) | Elimina request externo a Google Fonts, sin layout shift |
| Iconos | `lucide-react` | Ligero, tree-shakeable |
| Deploy | Vercel (conectado a GitHub) | CI/CD automático, Edge Network, preview deployments por PR |
| Linting/Format | ESLint + Prettier | Consistencia de código |

### Por qué NO usar ciertas cosas
- ❌ Librerías de UI pesadas (MUI, Ant Design) → Tailwind ya cubre todo, sin overhead de CSS-in-JS runtime.
- ❌ GSAP además de Framer Motion → redundante, más peso de bundle.
- ❌ Imágenes sin optimizar → siempre `next/image` con `sizes`, `priority` solo en LCP.

---

## 3. Principios de performance (no negociables)

1. **Mobile-first real**: se diseña y prueba primero en viewport de 375px, luego se escala con Tailwind (`sm:`, `md:`, `lg:`).
2. **LCP < 2.5s en 4G**, **CLS ~ 0**, **INP < 200ms**.
3. Animaciones solo con propiedades que no disparan reflow: `transform`, `opacity`, `filter`. Nunca animar `width`, `height`, `top`, `left` directamente.
4. `will-change` y `transform: translateZ(0)` en elementos con animación 3D/tilt para forzar GPU compositing.
5. Lazy-load de secciones fuera del viewport inicial con `next/dynamic` (excepto el Hero).
6. Fuentes con `next/font`, `font-display: swap`, subset solo de los caracteres necesarios.
7. Sin librerías de analytics/tracking pesadas de entrada; si se necesita, Vercel Analytics (ligero, nativo).
8. Todas las imágenes en WebP/AVIF vía `next/image`, con `blur placeholder`.
9. Bundle JS del Hero + above-the-fold debe ser mínimo; todo lo demás se divide en chunks.
10. `prefers-reduced-motion` respetado: desactivar/simplificar animaciones si el usuario lo indica en su OS.

---

## 4. Sistema de diseño (dinámico y escalable)

Todo el layout, tipografía, espaciados y colores deben salir de **variables CSS (custom properties)** conectadas a la config de Tailwind — nunca valores hardcodeados en los componentes. Esto permite cambiar el theme completo desde un solo archivo.

```css
/* app/globals.css */
:root {
  /* Colores base — dark mode moderno, propuesta a validar con imagen de referencia */
  --color-bg: #0a0a0f;
  --color-bg-elevated: #14141c;
  --color-text-primary: #f5f5f7;
  --color-text-secondary: #a1a1aa;
  --color-accent: #6366f1;      /* indigo vibrante */
  --color-accent-2: #22d3ee;    /* cyan para contraste/gradientes */
  --color-border: rgba(255,255,255,0.08);

  /* Tipografía fluida con clamp() — escala sola entre mobile y desktop */
  --font-size-hero: clamp(2.5rem, 8vw, 5.5rem);
  --font-size-h2: clamp(1.75rem, 4vw, 3rem);
  --font-size-body: clamp(1rem, 1.2vw, 1.125rem);

  /* Espaciado dinámico */
  --space-section: clamp(4rem, 10vw, 8rem);
  --space-gap: clamp(1rem, 3vw, 2rem);

  /* Radios y sombras consistentes */
  --radius-card: 1.25rem;
  --shadow-card: 0 8px 30px rgba(0,0,0,0.25);
}
```

`tailwind.config.ts` extiende `theme.extend` referenciando estas variables (`colors: { accent: 'var(--color-accent)' }`, etc.), para que **todo el proyecto** (componentes, cards, botones) herede cambios desde un único punto.

---

## 5. Estructura de secciones y especificación de animaciones

### 5.1 Hero (Main)
- Headline con palabra rotativa en loop: **"Diseño webs [Escalables / Modernas / Seguras]"**
- Implementación: `AnimatePresence mode="wait"` + `useEffect` con `setInterval` (~2.5s por palabra) cambiando de key.
- Animación de entrada/salida de cada palabra: fade + slide vertical corto (`y: 10 → 0`, `opacity: 0 → 1`).
- CTA principal + scroll indicator animado (sutil, loop infinito con `repeat: Infinity`).

### 5.2 Servicios
- Grid de cards (1 col mobile → 2-3 col desktop).
- Efecto **3D tilt on hover**: usando `useMotionValue` + `useTransform` de Framer Motion mapeando posición del mouse (`rotateX`, `rotateY`) con `perspective` en el contenedor padre.
- En mobile (sin hover real): el tilt se omite o se reemplaza por un efecto sutil on-tap; no se fuerza hover táctil.
- Spring config suave: `stiffness: 150, damping: 15`.

### 5.3 Proyectos
- Efecto **stacked cards**: las cards se posicionan superpuestas (`position: absolute` dentro de un contenedor con altura fija), la card activa al frente con `scale: 1, opacity: 1, filter: blur(0px)`, las de atrás con `scale: 0.9, opacity: 0.6, filter: blur(4px)`, escalando progresivamente por índice.
- Navegación: swipe/drag (`drag="x"` de Framer Motion) en mobile, botones prev/next o scroll-snap en desktop.
- Transición con `AnimatePresence` y spring physics al cambiar de card activa.
- Ojo con perf: `filter: blur()` es costoso — limitar el blur a máx. 2 cards visibles simultáneamente, no renderizar el resto del stack fuera de vista.

### 5.4 Logos (clientes/tecnologías) — Infinite slider
- Track horizontal duplicado (contenido x2) animado con `translateX` en loop infinito (`repeat: Infinity, ease: "linear", duration` proporcional al ancho del contenido).
- Pausa on-hover en desktop (opcional).
- Implementado con CSS `@keyframes` puro (no Framer Motion) para este caso — es más performante para loops infinitos simples y no depende de JS/hydration.

### 5.5 Contáctame
- Slider infinito de texto (mismo patrón CSS que Logos) con frase repetida tipo "¿Trabajamos juntos? — Contáctame — ¿Trabajamos juntos? —"
- Formulario debajo: nombre, email, mensaje (validado con Zod).
- Al enviar: construye un mensaje prellenado y redirige a `https://wa.me/[numero]?text=[mensaje-encoded]`.
- Sin backend, sin API route necesaria — todo client-side.

---

## 6. Estructura de carpetas propuesta

```
portfolio/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── Services.tsx
│   │   ├── Projects.tsx
│   │   ├── LogoSlider.tsx
│   │   └── Contact.tsx
│   ├── ui/
│   │   ├── TiltCard.tsx
│   │   ├── StackedCard.tsx
│   │   ├── InfiniteSlider.tsx
│   │   └── RotatingWord.tsx
│   └── layout/
│       ├── Header.tsx
│       └── Footer.tsx
├── lib/
│   ├── utils.ts
│   └── constants.ts       # data de servicios, proyectos, logos (placeholders)
├── public/
│   └── images/             # placeholders por ahora
├── tailwind.config.ts
├── next.config.js
└── PROJECT.md
```

---

## 7. Datos placeholder necesarios (mientras no subas assets reales)

- 3–4 servicios (título + descripción corta + ícono de `lucide-react`)
- 3–5 proyectos (título, descripción, imagen placeholder `/images/placeholder-project.jpg`, link)
- 6–8 "logos" de tecnologías (pueden ser íconos de `lucide-react` o SVGs simples de stack: React, Next.js, Tailwind, TypeScript, etc.)
- Número de WhatsApp de contacto (a definir)

---

## 8. Checklist de entrega (Definition of Done)

- [ ] Lighthouse mobile ≥ 90 en Performance
- [ ] CLS = 0, sin layout shifts al cargar fuentes/imágenes
- [ ] Todas las animaciones respetan `prefers-reduced-motion`
- [ ] Responsive validado en 375px, 768px, 1024px, 1440px
- [ ] Deploy funcional en Vercel desde `main` branch
- [ ] Sin console errors/warnings
- [ ] Formulario de contacto redirige correctamente a WhatsApp con mensaje prellenado
- [ ] Variables de tema centralizadas (cambiar 1 color/fuente afecta todo el sitio)

---