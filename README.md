# Portfolio Editorial — Carlota Sánchez de Ágreda

Portfolio web editorial y artístico de **Carlota Sánchez de Ágreda (Visual Artist)**, 2026–2027, desarrollado a partir de la estética, tipografía, paleta cromática y obras de `PORTFOLIO.pdf`.

## Stack Tecnológico

- **Framework:** React 19 + TypeScript + Vite
- **Estilos:** Tailwind CSS v4 (paleta editorial `#161212`, `#F4F1EA`, `#F2A2E8`, `#2B547E`, `#C5A869`)
- **Animaciones:** Framer Motion (`MotionConfig reducedMotion="user"`)
- **Iconografía:** Lucide React (`strokeWidth={1.25}`)
- **Assets:** Imágenes extraídas de `PORTFOLIO.pdf` y optimizadas a `.webp` (calidad 85%) en `public/assets/`

## Desarrollo Local

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Compilar para producción
npm run build
```

## Cómo añadir o actualizar obras en el futuro

Toda la información de proyectos, textos conceptuales y rutas de imágenes está centralizada en un único archivo:

- [`src/data/portfolio.ts`](src/data/portfolio.ts)

### Pasos para añadir una nueva obra

1. **Optimiza y guarda la imagen** (recomendado formato `.webp`) dentro de la subcarpeta correspondiente en `public/assets/projects/`:
   - `public/assets/projects/illustrations/` — Ilustraciones / *Lady of Shalott*
   - `public/assets/projects/prints/` — Cartelería y diseño editorial (*Prints*)
   - `public/assets/projects/cyanotypes/` — Cianotipias (*Sacred Vanity*)
   - `public/assets/projects/wip/` — Proyectos en desarrollo / TFG

2. **Añade el objeto en `src/data/portfolio.ts`** dentro del array correspondiente (`ILLUSTRATION_SECTION.plates`, `PRINTS_SECTION.posters`, `PRINTS_SECTION.magazine`, `CYANOTYPES_SECTION.archive`, etc.):

```ts
{
  id: 'nueva-obra-01',
  title: 'Título de la obra',
  subtitle: 'Categoría o subtítulo técnico',
  section: '03 / Prints',
  category: 'prints', // 'illustration' | 'prints' | 'cyanotypes' | 'wip'
  image: '/assets/projects/prints/nueva-obra-01.webp',
  caption: 'Texto conceptual o ficha técnica que aparecerá en el Lightbox.',
  aspect: 'portrait', // 'portrait' | 'landscape' | 'square'
}
```

3. **Guarda los cambios y haz push a GitHub**: si tienes configurado el despliegue continuo descrito en [`DEPLOY.md`](DEPLOY.md), la web se actualizará automáticamente en unos segundos.

## Estructura principal

- `public/PORTFOLIO.pdf` — Copia descargable del portfolio original.
- `scripts/extract_assets.py` — Script Python (`pymupdf` + `Pillow`) usado para extraer y convertir a `.webp` las obras desde `PORTFOLIO.pdf`.
- `src/data/portfolio.ts` — Fuente única de datos, biografía, habilidades y obras.
- `src/components/` — Componentes modulares (`Navbar`, `Hero`, `AboutSection`, `IllustrationSection`, `PrintsSection`, `CyanotypesSection`, `WipSection`, `FooterConnect`, `Lightbox`).
