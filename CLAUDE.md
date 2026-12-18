# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**NextFlow Landing Page** - Landing page profesional para NextFlow, una empresa colombiana de desarrollo de software y automatizaciones con IA.

### Stack Tecnológico

- **Framework**: Next.js 15 con App Router
- **React**: 19
- **TypeScript**: Strict mode
- **UI**: Material-UI v6 + Tailwind CSS
- **Animaciones**: Framer Motion (con soporte para `prefers-reduced-motion`)
- **3D Graphics**: Spline (`@splinetool/react-spline`) para avatares interactivos
- **State Management**: TanStack Query v5
- **Forms**: React Hook Form + Zod
- **Email**: Nodemailer
- **Analytics**: Google Analytics 4 + Meta Pixel
- **Iconos**: Material-UI Icons + Lucide React

## Common Commands

```bash
# Desarrollo
npm run dev          # Servidor de desarrollo en puerto 3000

# Build y producción
npm run build        # Build de producción (requiere pasar type-check y lint)
npm start            # Iniciar servidor de producción en puerto 3000
npm run type-check   # Verificar tipos de TypeScript (strict mode)
npm run lint         # Ejecutar ESLint (eslint .)
npm run lint -- --fix  # Corregir automaticamente lo que se pueda

# Deploy con PM2 (Hostinger)
npm run pm2:start    # Iniciar con PM2 (nombre: "nextflow")
npm run pm2:restart  # Reiniciar aplicación
npm run pm2:stop     # Detener aplicación
npm run pm2:logs     # Ver logs en tiempo real
npm run pm2:status   # Ver estado de todos los procesos PM2
```

**NOTA**: El build de producción tiene las siguientes optimizaciones:
- `removeConsole: true` - Elimina todos los console.log en producción
- Strict mode de TypeScript habilitado (`noUnusedLocals`, `noUnusedParameters`, `noImplicitReturns`)
- Security headers configurados (X-Frame-Options, CSP, etc.)

## Flujo de Trabajo con Git

### Dos ramas: `desarrollo` y `main`

Desde el **2026-12-18** el repositorio tiene exactamente **dos ramas**:

| Rama | Propósito | Quién escribe ahí |
|------|-----------|-------------------|
| **`desarrollo`** | Rama de trabajo. Todos los cambios, pruebas y desarrollos. | Santiago, Samuel y Diego, a diario |
| **`main`** | **Solo producción.** Refleja lo que está desplegado en Hostinger. | Nadie directamente: solo recibe merges desde `desarrollo` |

**Nunca se commitea directo a `main`.** `main` solo avanza cuando `desarrollo` está probado y listo para desplegar.

Las ramas por persona y por feature (`samuel-aristizabal`, `santiago-chavarro`, `diego-gil`, `feat/pricing-section`) fueron absorbidas y **eliminadas** del remoto. No recrearlas.

### Trabajo diario (en `desarrollo`)

```bash
git checkout desarrollo
git pull --rebase origin desarrollo
# ... trabajar ...
npm run type-check                 # debe pasar antes de subir
npm run lint                       # sin errores (warnings se toleran)
git add -A && git commit -m "..."
git push origin desarrollo
```

**Reglas**:
- No crear ramas nuevas salvo acuerdo explícito del equipo.
- Commits pequeños y frecuentes: los tres trabajan sobre la misma rama, así se reducen los conflictos.
- `npm run type-check` y `npm run lint` deben pasar antes de cada push.

### Promover a producción (`desarrollo` → `main`)

Cuando lo que hay en `desarrollo` está probado y se quiere desplegar:

```bash
git checkout desarrollo
git pull --rebase origin desarrollo
npm run build                      # debe compilar sin errores

git checkout main
git pull origin main
git merge --no-ff desarrollo -m "release: <qué incluye>"
git push origin main
```

Después, desplegar en el servidor (ver [Deployment](#deployment)).

Tras el release, volver a `desarrollo` para seguir trabajando:

```bash
git checkout desarrollo
```

### Sincronizar un clon que todavía tiene las ramas viejas

Quien tenga un clon anterior a la consolidación seguirá viendo las ramas borradas en local; si hace push desde una de ellas, **GitHub la recrea**. Para alinear el clon:

```bash
git fetch --prune                  # borra las referencias remotas muertas
git checkout desarrollo            # la rama de trabajo
git pull --rebase origin desarrollo
git branch -D samuel-aristizabal santiago-chavarro diego-gil feat/pricing-section
npm install                        # el lockfile cambió
```

Si hay trabajo local sin subir en alguna de esas ramas, rescatarlo **antes** de borrarla:

```bash
git checkout desarrollo
git cherry-pick <sha-del-commit>
```

## Arquitectura del Proyecto

### Organización por Features

El proyecto usa una arquitectura por features donde cada funcionalidad tiene sus componentes, tipos y lógica agrupados:

```
components/
├── layout/          # Componentes de layout (Header, Footer)
├── sections/        # Secciones del landing (Hero, About, Services, etc.)
├── ui/             # Componentes reutilizables (Button, Card, Modal)
└── providers/      # Context providers (Theme, Query)
```

### Gestión de Datos

Los datos se manejan de forma **estática** en archivos TypeScript para fácil actualización:

- `data/team.ts` - Miembros del equipo (4 personas: 2 fundadores + 2 colaboradores)
- `data/services.ts` - Servicios ofrecidos (6 servicios, destacar n8n)
- `data/projects.ts` - Portfolio de proyectos (5 proyectos con filtros por categoría)
- `data/clients.ts` - Clientes y casos de éxito
- `data/translations/` - ⚠️ **Huérfano**: JSON de i18n (es.json, en.json) que ya nadie importa

**IMPORTANTE**: Al agregar/modificar contenido, siempre actualizar estos archivos en lugar de hardcodear en componentes.

### Rutas

El sitio es **una sola página en español**, servida en la raíz:

```
/                    Landing completa (app/page.tsx)
/api/contact         POST — formulario de contacto
/api/chat            POST — chat de NAIA
```

**No hay i18n.** No existe `app/[locale]/`, no existe `middleware.ts`, y `next-intl` **no es una dependencia** del proyecto. Entrar a `/es` o `/en` devuelve 404. La navegación del Header son anclas (`#about-section`, `#services`, `#projects`, `#pricing`, `#contact`) dentro de la misma página.

**Arquitectura de layouts**:
- `app/layout.tsx` - Layout único, con `<html>`, `<body>`, metadata y providers
- `app/page.tsx` - Home: compone todas las secciones
- `app/error.tsx`, `app/loading.tsx`, `app/not-found.tsx` - Estados de la ruta

**Restos de la i18n anterior** (presentes en el repo, sin uso):
- `lib/i18n.ts` - Solo exporta `locales = ['es']`; nadie lo importa
- `data/translations/es.json`, `en.json` - Nadie los importa

Se pueden borrar cuando se confirme que no se va a retomar el multi-idioma. Si se retoma, rehacerlo desde cero: la implementación anterior ya no existe.

**Nota sobre Next.js 15**: en rutas que sí reciban `params` o `searchParams`, ambos son **Promise** y requieren `await`:
```typescript
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
}
```

### Theme System

- **MUI Theme**: Definido en `lib/theme.ts` con colores de NextFlow
- **Modo oscuro**: Manejado por Providers con localStorage persistence
- **Tailwind**: Integrado con MUI, usar utility classes cuando sea apropiado

### Paleta de Colores Completa

```
/* Backgrounds */
Hero / NAIASection:    #030303
Contact / alternadas:  #09090f
Cards / modales:       #111827   (gray-900)
Cards hover:           rgba(255,255,255,0.05)

/* Brand */
Primary (morado):      #8B5CF6
Primary dark:          #7C3AED
Primary light:         #A78BFA
Secondary (azul):      #3B82F6
Accent (magenta):      #D946EF   ← CTAs, highlights
Accent hover:          #C026D3

/* Texto */
Principal:             #FFFFFF
Secundario:            #D1D5DB   (gray-300)
Muted:                 #9CA3AF   (gray-400)
Disabled:              #6B7280   (gray-500)

/* Funcionales */
WhatsApp:              #25D366
Error:                 #EF4444
Warning:               #F59E0B
Instagram:             #E879F9

/* Neon effects */
Neon 1:                #b800ff
Neon 2:                #ff00d4
Neon 3:                #ff00f7
```

### Gradientes Estándar

```css
/* Avatar NAIA / badge primario */
linear-gradient(135deg, #7C3AED, #C026D3)

/* Texto label NAIA */
linear-gradient(135deg, #A78BFA 0%, #F0ABFC 50%, #67E8F9 100%)

/* Botones CTA */
linear-gradient(to right, #7C3AED, #C026D3)

/* Títulos de sección hero */
linear-gradient(to bottom, #FFFFFF 0%, rgba(255,255,255,0.65) 100%)

/* Fondo eyebrow badge */
rgba(139, 92, 246, 0.1), border rgba(139, 92, 246, 0.2)
```

### Tipografía Responsiva

```css
Hero headline:   clamp(1.5rem, 3.5vw, 2.75rem)
Section titles:  clamp(2rem, 4vw, 3.2rem)
Subtítulos:      clamp(0.875rem, 1.2vw, 1rem)
Body:            1rem / line-height 1.7
Labels:          0.875rem
Eyebrow:         11px, letter-spacing 0.2em, uppercase

/* Pesos */
Títulos:         font-weight 700
Semibold:        font-weight 600
Body:            font-weight 400
Letter spacing:  -0.02em (títulos)
```

### Estilos de Cards (proyectos / servicios)

```css
background: rgba(255,255,255,0.03)
border: 1px solid rgba(255,255,255,0.07)
border-radius: 16px (projects) / 12px (contact)
backdrop-filter: blur(8px)
transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease

/* Hover */
background: rgba(255,255,255,0.05)
border-color: rgba(139,92,246,0.4)
transform: translateY(-8px)
box-shadow: 0 20px 40px rgba(139,92,246,0.15)
```

### Glassmorphism (chat, inputs, paneles)

```css
background: rgba(255,255,255,0.04)
border: 1px solid rgba(255,255,255,0.09)
backdrop-filter: blur(12px)
border-radius: 12px–20px
```

### Background Effects en NAIASection

La nueva NAIASection (Hero) usa efectos atmosféricos sofisticados:
- **Spotlight SVG**: Componente reutilizable con blur filter, posicionado en top-left
  - Animación: fade-in + scale transform (definida en `tailwind.config.ts`)
  - Fill color: `rgba(139, 92, 246, 0.28)` (morado transparente)
- **Radial Gradients**: 3 capas de gradientes radiales
  1. Primer glow: `ellipse 70% 55% at 20% 50%` - morado oscuro (20% opacity)
  2. Segundo glow: `ellipse 55% 65% at 85% 45%` - magenta (6% opacity)
  3. Tercer glow (en HeroVisual): `ellipse 60% 70% at 55% 45%` - morado (9% opacity)
- **Grid Texture**: Pattern lineal 72x72px con `rgba(139,92,246,1)`, 1.6% opacity
- **Vignettes**: Fade gradients en bottom (30% height) y left (25% width)
- **Responsive**: Positioning y sizing adaptan con viewport usando `clamp()`
- **Animación**: Fade-in + slide-up on mount (respeta `prefers-reduced-motion`)

## Estructura de Componentes

### Layout Components

- **Header**: Navegación sticky, toggle de tema/idioma, menú mobile responsive
- **Footer**: Links, redes sociales, copyright
- **WhatsAppButton**: Botón flotante sticky bottom-right con analytics tracking

### Section Components

Orden real de las secciones en la home (ver `app/page.tsx`):

1. **CinematicSection** ⭐ (Hero) - Escena cinemática WebGL a pantalla completa
   - Coordina el aspecto del `Header` mediante `data-nav` y un `IntersectionObserver` sobre una franja del 1% en el borde superior: `open` (transparente, sin logotipo) → `mark` (aparece el logotipo) → `solid` (aspecto normal)
   - **Componentes relacionados**:
     - `components/sections/CinematicSection.tsx` - Contenedor y lógica de `data-nav`
     - `components/conceptos/c/Cinematic.tsx` - Escena
     - `components/conceptos/c/scene.ts` - Definición de la escena
     - `components/conceptos/kit/` - Kit compartido (fuentes, GL, math, `useScene`)
2. **BlueprintSection** - Guía Blueprint descargable ("¿Qué podrías automatizar en tu negocio?")
   - Runtime pesado en `components/sections/blueprint-runtime.js`, cargado con `import()` dinámico
   - Se monta de forma diferida con `IntersectionObserver` (`rootMargin: 600px`) + `requestIdleCallback`, para no interrumpir el scroll del menú hacia secciones inferiores
   - Fallback accesible en SSR con link directo a `/blueprint/Blueprint.pdf`
3. **AboutSection** - Equipo (fundadores destacados primero)
4. **ServicesSection** - Grid de servicios con iconos MUI (destacar n8n)
5. **ProjectsSection** - Portfolio con filtros por categoría
6. **PricingSection** - Planes de cotización (filtros, tabla comparativa y calculadora de crédito)
7. **CTASection** - Call to action para agendar consultoría
8. **ContactSection** - Formulario de contacto con validación (envuelta en `ClientOnly`)

**Secciones existentes pero NO montadas**:
- **ClientsSection** (`components/sections/ClientsSection.tsx`) - Está **oculta a propósito**: sus cifras y el testimonio son de ejemplo. Volver a incluirla solo con casos reales.
- **NAIASection** (`components/sections/NAIASection.tsx` + `components/sections/hero/`) - Antiguo hero con chat de NAIA y avatar 3D de Spline. Reemplazado por `CinematicSection`; el código sigue en el repo pero no se renderiza.

#### NAIASection - Detalles de Implementación (legacy, no montada)

> ⚠️ **Esta sección ya no se renderiza en la home.** El hero actual es `CinematicSection`. La documentación se conserva porque el código sigue en el repo y partes del subdirectorio `components/sections/hero/` todavía se usan (p. ej. los módulos CSS). Al retomar NAIA, verificar antes contra el código real.

**Ubicación**: `components/sections/NAIASection.tsx` + subdirectorio `components/sections/hero/`

**Características técnicas**:
- **Framework**: Next.js 15 (App Router) + React 19
- **Estilos**: Tailwind CSS + estilos inline con CSS variables
- **Animaciones**: Framer Motion con soporte para `prefers-reduced-motion`
- **Diseño**: Glassmorphism con `backdrop-filter: blur(12px)`
- **Responsive**: Usa `clamp()` para tipografía y espaciado (sin breakpoints hardcodeados)
- **Altura**: `100dvh` (100% dynamic viewport height)
- **Dark mode**: Background `#030303`, colores morados/magentas del branding

**Componentes y responsabilidades**:

1. **ChatInterface** (`components/sections/hero/ChatInterface.tsx`)
   - Interfaz de chat completamente funcional
   - Efectos: Typewriter inicial, burbujas animadas, typing indicator
   - Quick action chips: e-commerce, sales, support (con respuestas contextuales)
   - Textarea con auto-resize (max-height: 120px)
   - Envío con Enter key o click en botón
   - **Accessibilidad**: `aria-live="polite"`, `aria-label` en botones/inputs, semantic HTML
   - **Respuestas mocked**:
     - CHIP_RESPONSES: Respuestas específicas por categoría seleccionada
     - DEFAULT_RESPONSES: Rotación de 4 respuestas genéricas
   - **Avatar NAIA**: Gradiente `linear-gradient(135deg, #7C3AED, #C026D3)` con glow
   - **Avatar Usuario**: Fondo gris sutil con badge "TÚ"

2. **HeroVisual** (`components/sections/hero/HeroVisual.tsx`)
   - Container para el avatar 3D Spline
   - Glow atmosférico detrás del personaje (radial gradient morado)
   - Vignettes para blend suave con fondos:
     - Bottom: fade to `#030303`
     - Left: fade to `#030303`
   - Label NAIA flotante con:
     - Text gradient: `linear-gradient(135deg, #A78BFA 0%, #F0ABFC 50%, #67E8F9 100%)`
     - Subtítulo: "Nextflow AI Assistant"

3. **SplineScene** (`components/ui/SplineScene.tsx`)
   - Wrapper lazy-loaded para `@splinetool/react-spline`
   - Suspense fallback durante carga
   - Props: `scene` (URL), `className` (opcional)
   - Escena actual: `https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode`

4. **Spotlight** (`components/ui/Spotlight.tsx`)
   - Componente SVG con blur filter
   - Animación CSS: fade-in + scale transform
   - Props: `className` (posición), `fill` (color)
   - Keyframe definido en `tailwind.config.ts`: `spotlight` animation

**Efectos visuales**:
- Atmosféricos: 3 capas de radial gradients con colores morados/rosas
- Grid texture: 72x72px, 1.6% opacity para patrón sutil
- Spotlight SVG: Posicionado en top-left con animation
- Vignettes: Gradientes lineales en bottom y left para blending
- Animación de entrada: Fade + slide up (respeta prefers-reduced-motion)

**Responsive design**:
```
Mobile (xs):
- Chat: full-width, flex-1 min-h-0
- Avatar: hidden

Desktop (lg+):
- Chat: 50% width (lg:w-1/2)
- Avatar: 50% width (flex-1)
- Ambas columnas: 100dvh height
```

**Tipografía responsiva**:
- Headline: `clamp(1.5rem, 3.5vw, 2.75rem)`
- Subtitle: `clamp(0.8rem, 1.2vw, 0.95rem)`
- Padding top: `clamp(3.5rem, 8vh, 5rem)`
- Padding left/right: `clamp(1.5rem, 5vw, 3rem)`

### UI Components

**En uso**:
- **ClientOnly**: Evita hydration mismatch; envuelve `ContactSection`
- **SplineScene**: Wrapper lazy-loaded de Spline 3D
- **Spotlight**: SVG con blur filter animado
- **WhatsAppButton**: Botón flotante con tracking
- **PageLoader**, **FloatingParticles**, **LinesBackground**, **WireframeBackground**

⚠️ **Existentes pero que nadie importa** (código muerto del refactor visual):
- **Button** — es un **stub sin implementar**: acepta `variant`, `size` y `fullWidth` pero los ignora; tiene un `TODO` pendiente. No usarlo sin implementarlo antes.
- **Modal** — también con `TODO` pendiente
- **Card**, **TeamCard**, **ServiceCard**, **ProjectCard**

Las secciones actuales dibujan sus propias tarjetas en vez de usar estos componentes. Antes de reutilizar cualquiera, verificar que haga lo que promete: varios quedaron a medias.

## Validación de Formularios

Usa **Zod** para schemas de validación en `lib/validations.ts`:

```typescript
const contactFormSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  company: z.string().optional(),
  message: z.string().min(10),
});
```

**React Hook Form** con `zodResolver` para integración en `hooks/useContactForm.ts`.

## API Routes

### POST /api/contact

- Recibe datos del formulario de contacto
- Valida con Zod
- Envía email con Nodemailer (2 emails: al equipo + confirmación al usuario)
- Retorna `{ success: boolean, message: string }`

**Variables de entorno requeridas**:
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`
- `EMAIL_FROM`, `EMAIL_TO`

### POST /api/chat

Backend real del chat de NAIA, contra la API de OpenAI.

⚠️ **Hoy ningún componente montado lo llama.** El único consumidor es `ChatInterface`, que solo usa `NAIASection`, y `NAIASection` no se renderiza (el hero actual es `CinematicSection`). El endpoint queda desplegado y funcional, listo para cuando se reconecte el chat, pero **no se ejercita desde la landing**.

- Usa la API de **OpenAI** (`gpt-4o-mini`, `max_tokens: 400`)
- Lleva un `SYSTEM_PROMPT` extenso con el contexto de NextFlow: quiénes somos, servicios, proyectos reales, integraciones y proceso de trabajo. **Al cambiar servicios o proyectos, actualizar también este prompt** en `app/api/chat/route.ts`
- Si falta `OPENAI_API_KEY`, responde `500` con `"OPENAI_API_KEY no configurada"`

**Variables de entorno requeridas**:
- `OPENAI_API_KEY`

## Analytics

Sistema de analytics unificado en `lib/analytics.ts`:

```typescript
// Inicializar (se hace automáticamente en Providers)
initAnalytics();

// Trackear eventos
trackEvent('contact_form_submit', { company: 'XYZ' });
trackEvent('whatsapp_click', { source: 'floating_button' });
```

**Eventos importantes a trackear**:
- `contact_form_submit`
- `whatsapp_click`
- `project_view`
- `service_click`
- `cta_click`

## Patrones de Código

### TypeScript Configuration

El proyecto usa **TypeScript strict mode** con reglas estrictas:
- `strict: true` - Modo estricto completo
- `noUnusedLocals: true` - No permite variables locales sin usar
- `noUnusedParameters: true` - No permite parámetros sin usar
- `noImplicitReturns: true` - Todas las rutas deben retornar un valor
- `noFallthroughCasesInSwitch: true` - Previene fall-through en switches
- `forceConsistentCasingInFileNames: true` - Nombres de archivos case-sensitive

**IMPORTANTE**: Siempre ejecutar `npm run type-check` antes de commit.

### ESLint

Configurado en **`eslint.config.mjs`** (flat config de ESLint 9).

```bash
npm run lint              # revisar
npm run lint -- --fix     # corregir lo automatizable
```

Notas de la configuración:
- `eslint-config-next` todavía se publica en formato eslintrc, así que se adapta con `FlatCompat` de `@eslint/eslintrc`. Si algún día publican flat config nativo, se puede simplificar.
- Se extiende `next/core-web-vitals` + `next/typescript`.
- Variables y parámetros prefijados con `_` se consideran intencionalmente sin usar, igual que en `tsconfig.json`.
- Los archivos `.js` de la raíz (como `next.config.js`) se tratan como CommonJS: ahí `require()` es correcto.

**El script usa `eslint .`, no `next lint`**: `next lint` está deprecado y desaparece en Next.js 16.

**Warnings pendientes** (no rompen el build, pero conviene resolverlos):
- `Button.tsx` — props declaradas y sin usar: el componente es un stub con `TODO`
- `ProcessSection.tsx`, `TechStackSection.tsx` — `sectionRef.current` leído en el cleanup de un `useEffect`
- `ChatInterface.tsx` — falta `isBlocked` en las dependencias de un `useCallback`

### Import Paths

Usar alias `@/` para imports (configurado en `tsconfig.json`):

```typescript
import { Button } from '@/components/ui/Button';
import { teamMembers } from '@/data/team';
import type { Service } from '@/types/service.types';
```

### Animaciones

Usar `useScrollAnimation` hook para animar elementos al scroll:

```typescript
const { elementRef, isVisible } = useScrollAnimation({ triggerOnce: true });

<div ref={elementRef} className={isVisible ? 'animate-fade-in' : ''}>
  {/* contenido */}
</div>
```

### Componentes Client vs Server

- **Server Components** (default): Páginas, layouts, componentes estáticos
- **Client Components** (`'use client'`): Interactividad, hooks, estado, event handlers

**Regla**: Solo agregar `'use client'` cuando sea necesario (hooks, eventos, estado).

**Ejemplos de cuándo usar Client Components**:
- Componentes que usan `useState`, `useEffect`, `useContext`
- Componentes con event handlers (`onClick`, `onChange`, etc.)
- Componentes que usan hooks personalizados (`useScrollAnimation`, `useContactForm`)
- Componentes de MUI que requieren interactividad (Modal, Dialog, etc.)

## Imágenes y Assets

### Ubicaciones

- Logo: `public/images/logo-light.svg` y `logo-dark.svg`
- Equipo: `public/images/team/[nombre].jpg` (400x400px)
- Proyectos: `public/images/projects/[proyecto].jpg` (1200x800px)
- Clientes: `public/images/clients/[cliente].png`
- OG Image: `public/images/og-image.jpg` (1200x630px)

### Uso con Next.js Image

```typescript
import Image from 'next/image';

<Image
  src="/images/team/santiago.jpg"
  alt="Santiago Chavarro"
  width={400}
  height={400}
  priority={false}
/>
```

## Variables de Entorno

**Públicas** (NEXT_PUBLIC_*, se incrustan en el bundle del cliente):
- `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_API_URL`
- `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_META_PIXEL_ID`, `NEXT_PUBLIC_ENABLE_ANALYTICS`
- `NEXT_PUBLIC_WHATSAPP`, `NEXT_PUBLIC_TIKTOK`, `NEXT_PUBLIC_INSTAGRAM`, `NEXT_PUBLIC_LINKEDIN`, `NEXT_PUBLIC_GITHUB`
- `NEXT_PUBLIC_N8N_WEBHOOK_URL`

**Privadas** (solo server, nunca con prefijo `NEXT_PUBLIC_`):
- `OPENAI_API_KEY` — **requerida**, sin ella `/api/chat` devuelve 500
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`
- `EMAIL_FROM`, `EMAIL_TO`

**Configuración**: Copiar `.env.local.example` a `.env.local` y completar valores.

⚠️ `.env.local` **no se commitea**. Al desplegar en un servidor nuevo hay que crearlo a mano: no viene en el `git pull`.

## Content Management

### Agregar un Nuevo Miembro del Equipo

1. Agregar foto en `public/images/team/[nombre].jpg`
2. Editar `data/team.ts`:

```typescript
{
  id: 'nuevo-miembro',
  name: 'Nombre Completo',
  role: 'Cargo',
  description: 'Descripción breve',
  image: '/images/team/nuevo.jpg',
  linkedin: 'https://linkedin.com/in/...',
  github: 'https://github.com/...',
  isFounder: false,
  order: 5,
}
```

### Agregar un Nuevo Servicio

Editar `data/services.ts`:

```typescript
{
  id: 'nuevo-servicio',
  title: 'Título del Servicio',
  description: 'Descripción breve',
  icon: 'NombreIconoMUI', // Ej: 'Code', 'Storage', 'Psychology'
  features: ['Feature 1', 'Feature 2', 'Feature 3'],
  highlighted: false, // true para destacar (como n8n)
  order: 7,
}
```

**Iconos disponibles**: Ver [MUI Icons](https://mui.com/material-ui/material-icons/)

### Agregar un Nuevo Proyecto

Los proyectos usan **nombres en código** para preservar la privacidad de los clientes (Tobias = 2becom, Bella = beautyglo, etc.). El nombre del cliente real NO debe aparecer en ningún archivo del repositorio.

1. Agregar screenshot en `public/images/projects/[codigo].jpg` (1200×800px)
2. Editar `data/projects.ts`:

```typescript
{
  id: 'codigo-proyecto',       // slug del nombre en código
  name: 'CODIGO — Descripción corta del sistema',
  description: 'Descripción breve para card (2 líneas máx)',
  howItWorks: 'Explicación técnica de cómo funciona',
  problemSolved: 'Resultado tangible que generó',
  technologies: ['Tech1', 'Tech2', 'Tech3', 'Tech4'],
  image: '/images/projects/codigo.jpg',
  category: 'automation', // 'automation' | 'ai' | 'web' | 'mobile'
  featured: false,         // true = aparece primero, badge "Destacado"
  order: 8,
}
```

**Proyectos actuales** (nunca mencionar el cliente real):

| id | Nombre | Cliente real | Categoría |
|----|--------|-------------|-----------|
| tobias | Tobias — 2B AI System | 2becom | ai |
| naia | NAIA — Nextflow AI Assistant | interno | ai |
| lia | LIA — Lead Intelligence Assistant | — | ai |
| tina | TINA — Task Intelligence Assistant | — | automation |
| bella | Bella — Beauty Efficiency Automation | beautyglo | automation |
| aria | ARIA — Automated Routing Assistant | — | automation |
| musa | MUSA — Marketing Studio Assistant | — | ai |

## Deployment

### Hostinger con PM2

El proyecto está configurado para deploy en Hostinger usando PM2. **Se despliega siempre desde `main`**, que es la rama de producción. El trabajo del día a día va en `desarrollo` y llega a `main` solo mediante un merge de release (ver [Flujo de Trabajo con Git](#flujo-de-trabajo-con-git)).

1. SSH al servidor
2. Clonar/pull el repo (rama `main`)
3. `npm install`
4. Configurar `.env.local`
5. `npm run build`
6. `npm run pm2:start`

**Actualizar**:
```bash
git pull origin main
npm install
npm run build
npm run pm2:restart
```

**IMPORTANTE**: verificar que `npm run build` termine sin errores **antes** de reiniciar PM2. Si el build falla, el proceso anterior sigue sirviendo la versión buena; no reiniciar hasta corregirlo.

### Variables de Entorno en Producción

`.env.local` **no viene en el `git pull`** (está en `.gitignore`). Hay que crearlo a mano en el servidor:

```bash
cp .env.local.example .env.local
nano .env.local
```

Checklist antes de levantar PM2:
- [ ] `OPENAI_API_KEY` con saldo — sin ella el chat de NAIA responde 500
- [ ] Credenciales SMTP válidas (con Gmail: contraseña de aplicación, no la normal)
- [ ] `EMAIL_FROM` y `EMAIL_TO` correctos
- [ ] `NEXT_PUBLIC_SITE_URL` y `NEXT_PUBLIC_API_URL` apuntando al dominio de producción
- [ ] IDs de analytics configurados
- [ ] Redes sociales (`NEXT_PUBLIC_WHATSAPP` con indicativo: `573159138270`)

**Importante**: las `NEXT_PUBLIC_*` se incrustan en el bundle **en tiempo de build**. Si cambias una, hay que volver a correr `npm run build`; reiniciar PM2 no basta.

## Security & Performance

### Security Headers (next.config.js)

El proyecto incluye headers de seguridad configurados:
- `X-DNS-Prefetch-Control: on` - Mejora performance de DNS
- `X-Frame-Options: SAMEORIGIN` - Previene clickjacking
- `X-Content-Type-Options: nosniff` - Previene MIME type sniffing
- `Referrer-Policy: origin-when-cross-origin` - Control de referrer

### Image Optimization

Configurado en `next.config.js`:
- Formatos: AVIF y WebP para mejor compresión
- Device sizes: Optimizado para múltiples dispositivos
- Image sizes: 16px a 384px para diferentes usos

**Uso**: Siempre usar el componente `next/image` en lugar de `<img>` tags.

### Build Optimizations

- **Production**: `removeConsole: true` elimina todos los console.log
- **React Strict Mode**: Habilitado para detectar problemas
- **TypeScript**: Build falla si hay errores de tipo (`ignoreBuildErrors: false`)
- **ESLint**: Build falla si hay **errores** de linting (`ignoreDuringBuilds: false`). Los **warnings** no lo rompen: aparecen en la salida del build y hay que irlos limpiando.
- **outputFileTracingRoot**: fija la raiz del workspace al directorio del proyecto

## SEO

El proyecto incluye:
- Meta tags optimizados en `app/layout.tsx`
- Open Graph tags para redes sociales
- Sitemap en `public/robots.txt`
- `robots.txt` configurado

**Imagen OG**: Debe existir en `public/images/og-image.jpg` (1200x630px)

**NOTA**: Los metadata están en `app/layout.tsx`, el layout raíz y único.

## Debugging

### Desarrollo Local

```bash
npm run dev
# Abrir http://localhost:3000
```

### Type Errors

```bash
npm run type-check
```

### Email Testing

1. Verificar que `.env.local` tiene credenciales SMTP
2. Probar formulario en `/#contact`
3. Revisar logs de Nodemailer en consola

### Analytics Testing

1. Instalar extensión "Google Analytics Debugger"
2. Verificar eventos en consola del navegador
3. Revisar en GA4 Real-Time reports

## Common Issues

### Error: Cannot find module ...

```bash
npm install
```

### Error: SMTP Authentication failed

- Verificar credenciales en `.env.local`
- Si usas Gmail, usar "Contraseña de aplicación" no la contraseña normal
- Verificar 2FA habilitado en cuenta de Google

### Build Error: Type errors

```bash
npm run type-check
# Revisar y corregir errores de TypeScript
```

### PM2 not starting

```bash
# Verificar que el build fue exitoso
npm run build

# Ver logs de PM2
npm run pm2:logs
```

### Error 404 al entrar a `/es` o `/en`

Es lo esperado: **el sitio no tiene i18n**. La única ruta es `/`. Ver [Rutas](#rutas).

### Error: `params` is not defined o type error con params

En Next.js 15, `params` es una Promise. Asegurarse de usar `await`:

```typescript
// En cualquier page.tsx o layout.tsx
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  // ...
}
```

## Team Information

**Equipo NextFlow** (actualizar en `data/team.ts` si cambia):

**Fundadores**:
1. Santiago Chavarro - Co-fundador & CEO
2. Samuel Aristizabal - Co-fundador & CTO

**Equipo**:
3. Diego - Diseñador Gráfico
4. Alejandro - Desarrollador y Colaborador

## Contacto y Redes Sociales

- WhatsApp: 3159138270
- TikTok: @next.flow.ai
- Instagram: @nextflowai_
- Email: ainextflow@gmail.com
 (configurar)

---

**Última actualización**: 2026-12-18
