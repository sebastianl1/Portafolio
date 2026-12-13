import type { Language } from '../contexts/LanguageContext'
import type { Project } from '../types/portfolio'

const projectsData: Record<Language, Project[]> = {
  en: [
    {
      id: 'spy-sena',
      title: 'SCADA SPy v1.0',
      description:
        'Real-time industrial process monitoring and supervision system. Live dashboard, P&ID/HMI viewer, alarms, user management, maintenance, and 3D plant visualization.',
      tags: ['JavaScript', 'SCADA', 'Webpack', 'Vite', 'FastAPI'],
      iframeUrl: 'https://sebastianl1.github.io/Spy_scada/',
      githubUrl: 'https://github.com/sebastianl1/SPY_SENA',
      thumbnail: 'projects/scada.jpg',
      credentials: { user: 'grupo3', password: 'grupo3' },
    },
    {
      id: 'proccess-phi',
      title: 'Proccesф',
      description:
        'Tool for designing P&ID diagrams, HMI interfaces, and technical PDFs for industrial systems, focused on chemical engineering processes.',
      tags: ['P&ID', 'HMI', 'Chemical Engineering', 'Process Design'],
      iframeUrl: 'https://hmi-editor.pages.dev/',
      githubUrl: 'https://hmi-editor.pages.dev/',
      thumbnail: 'projects/hmi.jpg',
    },
    {
      id: 'fractalab2',
      title: 'FractaLab Sl',
      description:
        'Interactive laboratory for chaos theory and nonlinear dynamics. Bifurcation diagrams, Mandelbrot set isomorphism, 3D phase space, Lyapunov exponents, cobweb plots, and real engineering applications.',
      tags: ['Chaos Theory', 'Mandelbrot', 'Nonlinear Dynamics', 'React', 'TypeScript', 'Mathematics'],
      iframeUrl: 'https://sebastianl1.github.io/Fractalab/',
      githubUrl: 'https://github.com/sebastianl1/FractaLab',
      thumbnail: 'projects/fractal.jpg',
    },
    {
      id: 'randi',
      title: 'RANDI — Local AI Assistant for Termux',
      description:
        'Run local LLMs (DeepSeek, Qwen, Gemma) on your Android device with Ollama and WebGPU. TUI chat, web interface, vision, voice and image generation. 100% offline after downloading models.',
      tags: ['Termux', 'AI', 'LLM', 'Ollama', 'Python', 'WebGPU'],
      iframeUrl: 'https://sebastianl1.github.io/randi_IA/',
      githubUrl: 'https://github.com/sebastianl1/randi_IA',
      thumbnail: 'projects/randi.jpg',
    },
    {
      id: 'antigravity',
      title: 'Antigravity CLI for Termux',
      description:
        "Native installer for Google's Antigravity CLI (agy) — a terminal AI coding agent — running directly on Android. No proot, no VMs, with multi-source download and SHA256 verification.",
      tags: ['Termux', 'Android', 'AI', 'Bash', 'CLI'],
      iframeUrl: 'https://sebastianl1.github.io/antigravity-termux/',
      githubUrl: 'https://github.com/sebastianl1/antigravity-termux',
      thumbnail: 'projects/antigravity.jpg',
    },
    {
      id: 'opencode-termux',
      title: 'OpenCode for Termux',
      description:
        "Native installer for OpenCode CLI on Android ARM64. Official glibc binary launched through Termux's glibc layer with a native C launcher. Multi-source download (vendor, mirror, npm, termuxvoid).",
      tags: ['Termux', 'Android', 'AI', 'CLI', 'C', 'Bash'],
      iframeUrl: 'https://sebastianl1.github.io/opencode-termux/',
      githubUrl: 'https://github.com/sebastianl1/opencode-termux',
      thumbnail: 'projects/opencode.jpg',
    },
    {
      id: 'claude-code-termux',
      title: 'Claude Code for Termux',
      description:
        "Native installer for Anthropic's Claude Code on Android ARM64. Official binary run through Termux's glibc layer with a native launcher. SHA256-verified downloads with npm + mirror fallback.",
      tags: ['Termux', 'Android', 'AI', 'Claude', 'C', 'Bash'],
      iframeUrl: 'https://sebastianl1.github.io/claude-code-termux/',
      githubUrl: 'https://github.com/sebastianl1/claude-code-termux',
      thumbnail: 'projects/claude.jpg',
    },
    {
      id: 'freebuff-termux',
      title: 'Freebuff for Termux',
      description:
        "Native installer for Freebuff (Codebuff) on Android ARM64. Official glibc binary launched through Termux's glibc layer with a native C launcher. Multi-source download and cache support.",
      tags: ['Termux', 'Android', 'AI', 'Freebuff', 'C', 'Bash'],
      iframeUrl: 'https://sebastianl1.github.io/freebuff-termux/',
      githubUrl: 'https://github.com/sebastianl1/freebuff-termux',
      thumbnail: 'projects/freebuff.jpg',
    },
    {
      id: 'aura-lab',
      title: 'Aura Lab',
      description:
        'Interactive virtual laboratory for the Fibonacci sequence and the golden ratio φ. 3D golden spinner, sunflower phyllotaxis, Binet formula, Zeckendorf theorem and live visualizations as a lightweight PWA.',
      tags: ['Mathematics', 'Fibonacci', 'Golden Ratio', 'Three.js', 'TypeScript', 'PWA'],
      iframeUrl: 'https://sebastianl1.github.io/aura_lab/',
      githubUrl: 'https://github.com/sebastianl1/aura_lab',
      thumbnail: 'projects/aura.jpg',
    },
    {
      id: 'phistack',
      title: 'PhiStack',
      description:
        'Curated Termux lab for Android: 72 cybersecurity and development tools with interactive menus, a declarative catalog and obsolescence analysis. Bilingual ES/EN.',
      tags: ['Termux', 'Android', 'Cybersecurity', 'Python', 'Bash', 'OSINT'],
      iframeUrl: 'https://sebastianl1.github.io/phistack/',
      githubUrl: 'https://github.com/sebastianl1/phistack',
      thumbnail: 'projects/phistack.jpg',
    },
    {
      id: 'polymarket-edge-lab',
      title: 'Polymarket Edge Lab',
      description:
        'Validation and execution lab for edge on 15-minute Bitcoin Up/Down prediction markets on Polymarket. Strict TypeScript pipeline, honest backtesting, model calibration, paper trading and Telegram/webhook signals.',
      tags: ['Polymarket', 'TypeScript', 'Backtesting', 'CLI', 'Telegram', 'Data Science'],
      iframeUrl: 'https://sebastianl1.github.io/Polymarket_bot/',
      githubUrl: 'https://github.com/sebastianl1/Polymarket_bot',
      thumbnail: 'projects/polymarket.jpg',
    },
    {
      id: 'souphra',
      title: 'Souphra',
      description:
        'Music without interruptions: live Colombian radio, local library and continuous playback on Android. Free, no ads, no charges, with smooth transitions and synchronized lyrics.',
      tags: ['Android', 'Music', 'App', 'Radio', 'Streaming'],
      iframeUrl: 'https://sebastianl1.github.io/souphra-releases/',
      githubUrl: 'https://github.com/sebastianl1/souphra-releases',
      thumbnail: 'projects/souphra.jpg',
    },
  ],
  es: [
    {
      id: 'spy-sena',
      title: 'SCADA SPy v1.0',
      description:
        'Sistema de monitoreo y supervisión de procesos industriales en tiempo real. Dashboard en vivo, visor P&ID/HMI, alarmas, gestión de usuarios, mantenimiento y visualización 3D de planta.',
      tags: ['JavaScript', 'SCADA', 'Webpack', 'Vite', 'FastAPI'],
      iframeUrl: 'https://sebastianl1.github.io/Spy_scada/',
      githubUrl: 'https://github.com/sebastianl1/SPY_SENA',
      thumbnail: 'projects/scada.jpg',
      credentials: { user: 'grupo3', password: 'grupo3' },
    },
    {
      id: 'proccess-phi',
      title: 'Proccesф',
      description:
        'Herramienta para diseñar diagramas P&ID, interfaces HMI y PDFs técnicos para sistemas industriales, enfocado en procesos de ingeniería química.',
      tags: ['P&ID', 'HMI', 'Ingeniería Química', 'Diseño de Procesos'],
      iframeUrl: 'https://hmi-editor.pages.dev/',
      githubUrl: 'https://hmi-editor.pages.dev/',
      thumbnail: 'projects/hmi.jpg',
    },
    {
      id: 'fractalab2',
      title: 'FractaLab Sl',
      description:
        'Laboratorio interactivo de teoría del caos y dinámicas no lineales. Diagramas de bifurcación, isomorfismo con Mandelbrot, espacio de fases 3D, exponentes de Lyapunov, diagramas de telaraña y aplicaciones reales en ingeniería.',
      tags: ['Teoría del Caos', 'Mandelbrot', 'Dinámicas No Lineales', 'React', 'TypeScript', 'Matemáticas'],
      iframeUrl: 'https://sebastianl1.github.io/Fractalab/',
      githubUrl: 'https://github.com/sebastianl1/FractaLab',
      thumbnail: 'projects/fractal.jpg',
    },
    {
      id: 'randi',
      title: 'RANDI — Asistente IA local para Termux',
      description:
        'Ejecuta LLMs locales (DeepSeek, Qwen, Gemma) en tu dispositivo Android con Ollama y WebGPU. Chat TUI, interfaz web, visión, voz y generación de imágenes. 100% offline tras descargar los modelos.',
      tags: ['Termux', 'IA', 'LLM', 'Ollama', 'Python', 'WebGPU'],
      iframeUrl: 'https://sebastianl1.github.io/randi_IA/',
      githubUrl: 'https://github.com/sebastianl1/randi_IA',
      thumbnail: 'projects/randi.jpg',
    },
    {
      id: 'antigravity',
      title: 'Antigravity CLI para Termux',
      description:
        'Instalador nativo de Antigravity CLI (agy) — el agente de IA de Google para terminal — directamente en Android. Sin proot, sin VMs, con descarga multi-fuente y verificación SHA256.',
      tags: ['Termux', 'Android', 'IA', 'Bash', 'CLI'],
      iframeUrl: 'https://sebastianl1.github.io/antigravity-termux/',
      githubUrl: 'https://github.com/sebastianl1/antigravity-termux',
      thumbnail: 'projects/antigravity.jpg',
    },
    {
      id: 'opencode-termux',
      title: 'OpenCode para Termux',
      description:
        'Instalador nativo de OpenCode CLI en Android ARM64. Binario oficial glibc lanzado a través de la capa glibc de Termux con un launcher nativo en C. Descarga multi-fuente (vendor, mirror, npm, termuxvoid).',
      tags: ['Termux', 'Android', 'IA', 'CLI', 'C', 'Bash'],
      iframeUrl: 'https://sebastianl1.github.io/opencode-termux/',
      githubUrl: 'https://github.com/sebastianl1/opencode-termux',
      thumbnail: 'projects/opencode.jpg',
    },
    {
      id: 'claude-code-termux',
      title: 'Claude Code para Termux',
      description:
        'Instalador nativo de Claude Code de Anthropic en Android ARM64. Binario oficial ejecutado a través de la capa glibc de Termux con un launcher nativo. Descargas verificadas por SHA256 con fallback npm + mirror.',
      tags: ['Termux', 'Android', 'IA', 'Claude', 'C', 'Bash'],
      iframeUrl: 'https://sebastianl1.github.io/claude-code-termux/',
      githubUrl: 'https://github.com/sebastianl1/claude-code-termux',
      thumbnail: 'projects/claude.jpg',
    },
    {
      id: 'freebuff-termux',
      title: 'Freebuff para Termux',
      description:
        'Instalador nativo de Freebuff (Codebuff) en Android ARM64. Binario oficial glibc ejecutado a través de la capa glibc de Termux con launcher nativo en C. Descarga multi-fuente con verificación y caché.',
      tags: ['Termux', 'Android', 'IA', 'Freebuff', 'C', 'Bash'],
      iframeUrl: 'https://sebastianl1.github.io/freebuff-termux/',
      githubUrl: 'https://github.com/sebastianl1/freebuff-termux',
      thumbnail: 'projects/freebuff.jpg',
    },
    {
      id: 'aura-lab',
      title: 'Aura Lab',
      description:
        'Laboratorio virtual interactivo de la sucesión de Fibonacci y el número áureo φ. Girador áureo 3D, filotaxis del girasol, fórmula de Binet, teorema de Zeckendorf y visualizaciones en vivo como PWA ligera.',
      tags: ['Matemáticas', 'Fibonacci', 'Razón Áurea', 'Three.js', 'TypeScript', 'PWA'],
      iframeUrl: 'https://sebastianl1.github.io/aura_lab/',
      githubUrl: 'https://github.com/sebastianl1/aura_lab',
      thumbnail: 'projects/aura.jpg',
    },
    {
      id: 'phistack',
      title: 'PhiStack',
      description:
        'Laboratorio Termux curado para Android: 72 herramientas de ciberseguridad y desarrollo con menús interactivos, catálogo declarativo y análisis de obsolescencia. Bilingüe ES/EN.',
      tags: ['Termux', 'Android', 'Ciberseguridad', 'Python', 'Bash', 'OSINT'],
      iframeUrl: 'https://sebastianl1.github.io/phistack/',
      githubUrl: 'https://github.com/sebastianl1/phistack',
      thumbnail: 'projects/phistack.jpg',
    },
    {
      id: 'polymarket-edge-lab',
      title: 'Polymarket Edge Lab',
      description:
        'Laboratorio de validación y ejecución de edge en mercados de predicción Bitcoin Up/Down de 15 minutos en Polymarket. Pipeline en TypeScript estricto, backtesting honesto, calibración del modelo, paper trading y señales por Telegram/webhook.',
      tags: ['Polymarket', 'TypeScript', 'Backtesting', 'CLI', 'Telegram', 'Ciencia de Datos'],
      iframeUrl: 'https://sebastianl1.github.io/Polymarket_bot/',
      githubUrl: 'https://github.com/sebastianl1/Polymarket_bot',
      thumbnail: 'projects/polymarket.jpg',
    },
    {
      id: 'souphra',
      title: 'Souphra',
      description:
        'Música sin interrupciones: radio colombiana en vivo, biblioteca local y reproducción continua en Android. Gratis, sin anuncios ni cobros, con transiciones suaves y letras sincronizadas.',
      tags: ['Android', 'Música', 'App', 'Radio', 'Streaming'],
      iframeUrl: 'https://sebastianl1.github.io/souphra-releases/',
      githubUrl: 'https://github.com/sebastianl1/souphra-releases',
      thumbnail: 'projects/souphra.jpg',
    },
  ],
}

export function getProjects(lang: Language): Project[] {
  return projectsData[lang]
}
