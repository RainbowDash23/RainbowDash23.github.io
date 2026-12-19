export const PROJECTS = Object.freeze([
  Object.freeze({
    id: 'sentinelops',
    featured: true,
    categories: Object.freeze(['cybersecurity', 'fullstack']),
    image: 'assets/images/project-sentinelops.webp',
    width: 960,
    height: 600,
    repoUrl:
      'https://github.com/RainbowDash23/Mini-SIEM-Plataforma-de-Triaje-SOC-con-Ingesta-en-Tiempo-Real-Servidor-MCP',
    demoUrl: null,
    stack: Object.freeze([
      'TypeScript',
      'React',
      'Python 3.12',
      'PostgreSQL 16',
      'MCP Server',
      'Docker non-root',
      'MITRE ATT&CK',
    ]),
    es: Object.freeze({
      title: 'SentinelOps',
      categoryLabel: 'Ciberseguridad · Full-Stack',
      summary:
        'Mini-SIEM y plataforma de triaje SOC en tiempo real (SSE) con reglas Sigma mapeadas a MITRE ATT&CK (T1110, T1046, T1110.003, T1190, T1078), analítica Top IPs/MITRE, exportación forense Markdown/JSON y colector de logs en Python 3.12.',
      highlight:
        'Incluye servidor MCP de solo lectura con defensa contra prompt injection, JWT/RBAC, contenedores non-root, Vitest/Playwright/pytest y CI en GitHub Actions.',
      alt: 'Captura real del panel SOC de SentinelOps mostrando alertas en tiempo real, métricas MTTA/MTTR, Top IPs y tácticas MITRE ATT&CK.',
    }),
    en: Object.freeze({
      title: 'SentinelOps',
      categoryLabel: 'Cybersecurity · Full-Stack',
      summary:
        'Real-time Mini-SIEM and SOC triage platform (SSE) featuring Sigma-like rules mapped to MITRE ATT&CK (T1110, T1046, T1110.003, T1190, T1078), Top IPs/MITRE analytics, Markdown/JSON forensic exports, and a Python 3.12 log collector.',
      highlight:
        'Includes a read-only MCP server with prompt-injection defenses, JWT/RBAC, non-root Docker containers, Vitest/Playwright/pytest suites, and GitHub Actions CI.',
      alt: 'Real screenshot of the SentinelOps SOC dashboard showing live alerts, MTTA/MTTR metrics, Top source IPs, and MITRE ATT&CK tactics.',
    }),
  }),
  Object.freeze({
    id: 'peripherals-hub',
    featured: false,
    categories: Object.freeze(['desktop']),
    image: 'assets/images/project-peripherals-hub.webp',
    width: 960,
    height: 600,
    repoUrl: 'https://github.com/RainbowDash23/peripherals-hub',
    demoUrl: null,
    stack: Object.freeze(['Electron', 'React', 'TypeScript', 'node-hid']),
    es: Object.freeze({
      title: 'Peripherals Hub',
      categoryLabel: 'Desktop & Hardware',
      summary:
        'Hub de escritorio modular para inspeccionar y configurar periféricos de alto rendimiento (MAD60HE, Ajazz AJ159 Pro) mediante comunicación HID directa sin software privativo.',
      highlight:
        'Matriz interactiva de actuación/Rapid Trigger y lectura segura de endpoints USB.',
      alt: 'Captura real de Peripherals Hub mostrando la configuración por tecla del teclado MAD60HE y endpoints USB HID.',
    }),
    en: Object.freeze({
      title: 'Peripherals Hub',
      categoryLabel: 'Desktop & Hardware',
      summary:
        'Modular desktop hub built with Electron, React, TypeScript, and node-hid to inspect and configure high-performance peripherals (MAD60HE, Ajazz AJ159 Pro) without proprietary vendor software.',
      highlight:
        'Interactive actuation/Rapid Trigger matrix with safe USB HID endpoint inspection.',
      alt: 'Real screenshot of Peripherals Hub displaying per-key actuation settings for the MAD60HE keyboard and USB HID endpoints.',
    }),
  }),
  Object.freeze({
    id: 'vet-app',
    featured: false,
    categories: Object.freeze(['fullstack']),
    image: 'assets/images/project-vet-app.svg',
    width: 960,
    height: 600,
    repoUrl: 'https://github.com/RainbowDash23/vet-app',
    demoUrl: null,
    stack: Object.freeze(['TypeScript', 'Full-Stack', 'NFC', 'Multi-Clinic']),
    es: Object.freeze({
      title: 'Vet-App',
      categoryLabel: 'Full-Stack',
      summary:
        'Plataforma multi-clínica para gestionar pacientes, dueños, citas y expedientes veterinarios con acceso asistencial inmediato mediante llaveros NFC.',
      highlight:
        'Flujo clínico orientado a trazabilidad de historiales y consulta rápida en recepción.',
      alt: 'Vista arquitectónica vectorial de Vet-App ilustrando expedientes veterinarios multi-clínica y lectura de llaveros NFC.',
    }),
    en: Object.freeze({
      title: 'Vet-App',
      categoryLabel: 'Full-Stack',
      summary:
        'Multi-clinic veterinary platform for managing patients, owners, appointments, and medical dossiers with assisted check-in via NFC keychains.',
      highlight:
        'Clinical workflow built for medical record traceability and instant front-desk lookup.',
      alt: 'Vector architectural preview of Vet-App illustrating multi-clinic veterinary records and NFC keychain lookup.',
    }),
  }),
  Object.freeze({
    id: 'lioshort',
    featured: false,
    categories: Object.freeze(['fullstack']),
    image: 'assets/images/project-lioshort.svg',
    width: 960,
    height: 600,
    repoUrl: 'https://github.com/RainbowDash23/url-shortener',
    demoUrl: 'https://lioshort.vercel.app',
    stack: Object.freeze(['Next.js 15', 'TypeScript', 'Tailwind CSS v4', 'SQLite / PostgreSQL']),
    es: Object.freeze({
      title: 'LioShort',
      categoryLabel: 'Full-Stack',
      summary:
        'Acortador de URLs minimalista con redirección HTTP 302, conteo atómico de clics y capa de persistencia dual compatible con SQLite y PostgreSQL.',
      highlight:
        'Desplegado en producción con validación segura de URLs y respuesta rápida.',
      alt: 'Vista vectorial de LioShort mostrando acortamiento de enlaces, redirección HTTP 302 y conteo atómico de clics.',
    }),
    en: Object.freeze({
      title: 'LioShort',
      categoryLabel: 'Full-Stack',
      summary:
        'Minimalist URL shortener built with Next.js 15, TypeScript, and Tailwind CSS v4 featuring HTTP 302 redirects, atomic click counting, and dual SQLite/PostgreSQL persistence.',
      highlight:
        'Deployed live with strict URL protocol validation and fast redirect latency.',
      alt: 'Vector preview of LioShort showcasing URL shortening, HTTP 302 redirection, and atomic click tracking.',
    }),
  }),
  Object.freeze({
    id: 'realtime-chat-api',
    featured: false,
    categories: Object.freeze(['fullstack']),
    image: 'assets/images/project-realtime-chat.svg',
    width: 960,
    height: 600,
    repoUrl: 'https://github.com/RainbowDash23/realtime-chat-api',
    demoUrl: null,
    stack: Object.freeze(['Node.js', 'Express', 'Socket.io', 'PostgreSQL', 'JWT', 'Jest']),
    es: Object.freeze({
      title: 'Realtime Chat API',
      categoryLabel: 'Back-end',
      summary:
        'API de mensajería y presencia en tiempo real con salas grupales, autenticación JWT en el handshake de Socket.io, modelado relacional en PostgreSQL y suite de pruebas con Jest y Supertest.',
      highlight:
        'Separación limpia de capas con pruebas automatizadas de integración y autorización.',
      alt: 'Diagrama vectorial de Realtime Chat API mostrando canales Socket.io, handshake JWT y persistencia en PostgreSQL.',
    }),
    en: Object.freeze({
      title: 'Realtime Chat API',
      categoryLabel: 'Back-end',
      summary:
        'Real-time messaging and presence API featuring group channels, JWT authentication on Socket.io handshakes, relational modeling in PostgreSQL, and automated tests with Jest and Supertest.',
      highlight:
        'Clean service boundaries verified by integration and authorization test suites.',
      alt: 'Vector diagram of Realtime Chat API depicting Socket.io channels, JWT handshake, and PostgreSQL persistence.',
    }),
  }),
  Object.freeze({
    id: 'ecommerce-api',
    featured: false,
    categories: Object.freeze(['fullstack']),
    image: 'assets/images/project-ecommerce-api.svg',
    width: 960,
    height: 600,
    repoUrl: 'https://github.com/RainbowDash23/ecommerce-api',
    demoUrl: null,
    stack: Object.freeze(['Python', 'Django REST', 'PostgreSQL', 'Token Auth']),
    es: Object.freeze({
      title: 'E-Commerce API',
      categoryLabel: 'Back-end',
      summary:
        'API REST para tienda en línea con gestión de catálogo, carrito, checkout de pedidos y control consistente de inventario usando Django REST Framework y Token Authentication.',
      highlight:
        'Modelado relacional en PostgreSQL orientado a integridad transaccional.',
      alt: 'Diagrama vectorial de E-Commerce API mostrando endpoints Django REST, autenticación por token y flujo de inventario.',
    }),
    en: Object.freeze({
      title: 'E-Commerce API',
      categoryLabel: 'Back-end',
      summary:
        'REST API for online retail covering product catalogs, shopping carts, order checkout, and consistent inventory control built with Django REST Framework and Token Authentication.',
      highlight:
        'PostgreSQL relational schema designed around transactional integrity.',
      alt: 'Vector diagram of E-Commerce API showing Django REST endpoints, token authentication, and relational inventory flow.',
    }),
  }),
  Object.freeze({
    id: 'genshin-impact-guide',
    featured: false,
    categories: Object.freeze(['desktop']),
    image: 'assets/images/project-genshin-guide.svg',
    width: 960,
    height: 600,
    repoUrl: 'https://github.com/RainbowDash23/genshin-impact-guide',
    demoUrl: 'https://genshin-impact-guide-seven.vercel.app/',
    stack: Object.freeze(['React', 'TypeScript', 'Tailwind CSS']),
    es: Object.freeze({
      title: 'Genshin Impact Guide',
      categoryLabel: 'Frontend Web',
      summary:
        'Guía interactiva de misiones de mundo organizadas por regiones con navegación clara, seguimiento de progreso y despliegue continuo en Vercel.',
      highlight:
        'Interfaz responsiva orientada a consulta rápida desde escritorio y móvil.',
      alt: 'Vista vectorial de Genshin Impact Guide mostrando navegación por regiones y seguimiento de misiones.',
    }),
    en: Object.freeze({
      title: 'Genshin Impact Guide',
      categoryLabel: 'Frontend Web',
      summary:
        'Interactive world-quest guide organized by region with clear navigation, progression tracking, and live deployment on Vercel.',
      highlight:
        'Responsive interface designed for fast lookup across desktop and mobile.',
      alt: 'Vector preview of Genshin Impact Guide highlighting regional navigation and quest progression tracking.',
    }),
  }),
]);
