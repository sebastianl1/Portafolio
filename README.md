# Portafolio — Sebastián Laguna

<p align="center">
  <img src="public/og-image.png" alt="Sebastián Laguna | Portafolio" width="600">
</p>

Portafolio personal de **Juan Sebastián Laguna Beleño** — Ingeniero Químico de la
Universidad de América, Tecnólogo en Procesos de la Industria Química,
desarrollador full-stack, ciberseguridad y sistemas.

> **Sitio en vivo:** <https://sebastianl1.github.io/Portafolio/>

## Secciones

- **Hero** — Presentación con red social flotante.
- **Formación** — Estudios técnicos y profesionales con competencias.
- **Proyectos** — Tarjetas con captura, enlaces a la landing y al repositorio,
  y modal de vista previa (iframe).
- **Skills** — Áreas de conocimiento por dominio.
- **Contacto** — GitHub, LinkedIn, WhatsApp y email.

## Stack

| Capa        | Tecnología          |
| ----------- | ------------------- |
| Framework   | React 19            |
| Lenguaje    | TypeScript 5.9      |
| Bundler     | Vite 8              |
| Estilos     | CSS vanilla + variables |
| i18n        | Español / English (toggle) |
| Despliegue  | GitHub Pages (GitHub Actions) |

## Ejecutar localmente

```bash
npm install
npm run dev        # servidor de desarrollo
```

## Build y deploy

```bash
npm run build      # generate-seo -> tsc -b -> vite build (dist/)
npm run lint       # eslint src/
npm run typecheck  # tsc -b
```

- **GitHub Actions**: el workflow `.github/workflows/deploy.yml` compila y publica
  `dist/` en Pages al pushear a `main` (requiere Settings → Pages → Source:
  **GitHub Actions**).
- `npm run deploy` (gh-pages) queda como **fallback manual** en caso de emergencia.

## Estructura

```
portfolio/
├── public/
│   ├── projects/          # Capturas de proyectos
│   ├── certificates/      # PDFs de certificados
│   ├── og-image.png       # Imagen Open Graph
│   ├── robots.txt / sitemap.xml / llms.txt
│   └── manifest.json      # PWA
├── src/
│   ├── components/        # ui/, layout/, sections/, SocialFloating
│   ├── contexts/          # LanguageContext, ThemeContext
│   ├── data/              # profile, skills, projects, courses
│   ├── hooks/             # useScrollReveal, useMediaQuery
│   ├── i18n/              # translations.ts (EN/ES)
│   ├── styles/            # animations.css
│   └── types/             # portfolio.ts
├── docs/                  # Documentación interna (CONTEXT, CODE-REFERENCE)
├── index.html             # SEO/AEO: meta, og, JSON-LD (Person + ItemList)
└── vite.config.ts         # base '/Portafolio/'
```

## Proyectos destacados

- **RANDI** — Asistente de IA local para Termux (LLMs con Ollama y WebGPU).
- **Antigravity CLI para Termux** — Instalador nativo del agente de IA de Google.
- **OpenCode para Termux** — Instalador nativo de la terminal de IA OpenCode.
- **Claude Code para Termux** — Instalador nativo de la terminal de IA de Anthropic.
- **Aura Lab** — Laboratorio interactivo de Fibonacci y el número áureo φ (Three.js + PWA).
- **PhiStack** — Laboratorio Termux con 72 herramientas de ciberseguridad y desarrollo.
- **Polymarket Edge Lab** — Validación y backtesting de edge en mercados de predicción Bitcoin.
- **Souphra** — App Android de música: radio colombiana en vivo y reproducción continua.
- **SCADA SPy** · **Proccesф (P&ID/HMI)** · **FractaLab** — Automatización industrial, caos y matemáticas.

> Nota: algunos proyectos se despliegan en GitHub Pages y otros en Cloudflare Pages
> (p. ej. Proccesф → `hmi-editor.pages.dev`); se mantienen tal cual.

## Contacto

- GitHub: <https://github.com/sebastianl1>
- LinkedIn: <https://www.linkedin.com/in/juan-sebastian-laguna-bele%C3%B1o-925345160>

## Licencia

MIT
