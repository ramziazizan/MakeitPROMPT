export const PROJECT_TYPES = [
  {
    id: 'saas-dashboard',
    label: 'SaaS / Web Dashboard',
    description: 'Analytics, CRM, Admin Panel, Kasir/POS',
    defaultStack: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'PostgreSQL', 'Prisma'],
  },
  {
    id: 'ecommerce-marketplace',
    label: 'E-Commerce & Marketplace',
    description: 'Toko online, booking system, payment gateway',
    defaultStack: ['TypeScript', 'Next.js', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Redis'],
  },
  {
    id: 'mobile-app',
    label: 'Mobile App',
    description: 'Social, habit tracker, delivery, fintech',
    defaultStack: ['Flutter (Dart)', 'Firebase', 'REST API'],
  },
  {
    id: 'ai-agent-app',
    label: 'AI Wrapper / Agent App',
    description: 'Chatbot RAG, document analyzer, prompt tool, AI copilot',
    defaultStack: ['Python', 'FastAPI', 'TypeScript', 'React', 'LangChain', 'OpenAI SDK'],
  },
  {
    id: 'api-microservices',
    label: 'REST / GraphQL API & Microservices',
    description: 'Backend murni, webhook service',
    defaultStack: ['Gin', 'PostgreSQL', 'Redis', 'Docker', 'REST API'],
  },
  {
    id: 'cli-dev-tool',
    label: 'CLI / Developer Tool',
    description: 'Generator, formatter, linter, VS Code extension',
    defaultStack: ['TypeScript', 'Node.js'],
  },
  {
    id: 'iot-hardware',
    label: 'IoT & Hardware Telemetry',
    description: 'Smart home, monitoring sensor, automation',
    defaultStack: ['C++', 'ESP-IDF (ESP32/ESP8266)', 'MQTT', 'React', 'Tailwind CSS'],
  },
  {
    id: 'browser-extension',
    label: 'Chrome Extension / Browser Plugin',
    description: 'Productivity, scraper, UI enhancer',
    defaultStack: ['TypeScript', 'JavaScript', 'React', 'Tailwind CSS'],
  },
  {
    id: 'game-interactive-3d',
    label: 'Game / Interactive 3D',
    description: '2D platformer, WebGL showcase, visualisasi data',
    defaultStack: ['JavaScript', 'Three.js', 'WebGL', 'React'],
  },
];

export const TECH_CATEGORIES = [
  {
    id: 'frontend-web',
    label: 'Frontend & Web Full-Stack',
    groups: [
      {
        name: 'Languages',
        items: ['TypeScript', 'JavaScript', 'HTML/CSS', 'WebAssembly (Wasm)'],
      },
      {
        name: 'Frameworks & Libraries',
        items: [
          'React',
          'Next.js',
          'Vue.js',
          'Nuxt',
          'Svelte',
          'SvelteKit',
          'Angular',
          'Astro',
          'Remix',
          'SolidJS',
          'Qwik',
          'Alpine.js',
          'HTMX',
          'jQuery',
        ],
      },
      {
        name: 'Styling & UI Systems',
        items: [
          'Tailwind CSS',
          'shadcn/ui',
          'Radix UI',
          'Bootstrap',
          'Material UI (MUI)',
          'Chakra UI',
          'Ant Design',
          'DaisyUI',
          'Sass/SCSS',
          'Styled Components',
        ],
      },
      {
        name: 'State Management & Data Fetching',
        items: ['Zustand', 'Redux Toolkit', 'Jotai', 'TanStack Query', 'Pinia', 'SWR'],
      },
      {
        name: 'Build Tools',
        items: ['Vite', 'Turbopack', 'Webpack', 'esbuild', 'Parcel'],
      },
    ],
  },
  {
    id: 'backend-api',
    label: 'Backend & API',
    groups: [
      {
        name: 'JavaScript / TypeScript',
        items: [
          'Node.js',
          'Express',
          'NestJS',
          'Hono',
          'Fastify',
          'Koa',
          'Bun',
          'Deno',
          'ElysiaJS',
        ],
      },
      {
        name: 'Python',
        items: ['Django', 'FastAPI', 'Flask', 'Tornado', 'Sanic'],
      },
      {
        name: 'PHP',
        items: ['Laravel', 'Symfony', 'CodeIgniter', 'Slim', 'Yii'],
      },
      {
        name: 'Java / Kotlin',
        items: ['Spring Boot', 'Quarkus', 'Micronaut', 'Ktor', 'Jakarta EE'],
      },
      {
        name: 'Go (Golang)',
        items: ['Gin', 'Fiber', 'Echo', 'Chi', 'Gorilla Mux'],
      },
      {
        name: 'C# / .NET',
        items: ['ASP.NET Core', 'Blazor'],
      },
      {
        name: 'Ruby',
        items: ['Ruby on Rails', 'Sinatra'],
      },
      {
        name: 'Rust',
        items: ['Axum', 'Actix Web', 'Rocket', 'Warp'],
      },
      {
        name: 'Elixir',
        items: ['Phoenix'],
      },
      {
        name: 'C / C++',
        items: ['Crow', 'Drogon', 'Pistache'],
      },
      {
        name: 'API Protocols',
        items: [
          'REST API',
          'GraphQL (Apollo, Yoga)',
          'gRPC',
          'tRPC',
          'WebSockets',
          'Server-Sent Events (SSE)',
        ],
      },
    ],
  },
  {
    id: 'mobile-desktop',
    label: 'Mobile & Desktop',
    groups: [
      {
        name: 'Cross-Platform Mobile',
        items: [
          'Flutter (Dart)',
          'React Native (Expo)',
          'Kotlin Multiplatform (KMP)',
          'Ionic',
          'Capacitor',
          '.NET MAUI',
        ],
      },
      {
        name: 'Native Mobile',
        items: [
          'Swift / SwiftUI (iOS)',
          'Objective-C',
          'Kotlin / Jetpack Compose (Android)',
          'Java (Android)',
        ],
      },
      {
        name: 'Desktop Applications',
        items: [
          'Electron',
          'Tauri (Rust + Web)',
          'Qt (C++)',
          'WPF / WinUI (.NET)',
          'GTK',
          'PyQt / CustomTkinter',
        ],
      },
    ],
  },
  {
    id: 'database-baas',
    label: 'Database, BaaS & Caching',
    groups: [
      {
        name: 'Relational (SQL)',
        items: [
          'PostgreSQL',
          'MySQL',
          'MariaDB',
          'SQLite',
          'Microsoft SQL Server',
          'Oracle Database',
          'CockroachDB',
          'PlanetScale',
          'Neon',
        ],
      },
      {
        name: 'NoSQL & Document',
        items: ['MongoDB', 'CouchDB', 'DynamoDB', 'Firestore', 'Cassandra', 'ScyllaDB'],
      },
      {
        name: 'In-Memory & Caching',
        items: ['Redis', 'Valkey', 'Memcached', 'Dragonfly'],
      },
      {
        name: 'Vector Databases (AI)',
        items: ['Pinecone', 'Qdrant', 'Weaviate', 'Chroma', 'Milvus', 'pgvector'],
      },
      {
        name: 'Time-Series Databases',
        items: ['InfluxDB', 'TimescaleDB', 'Prometheus'],
      },
      {
        name: 'BaaS',
        items: ['Supabase', 'Firebase', 'Appwrite', 'PocketBase', 'Convex'],
      },
      {
        name: 'ORM & Query Builders',
        items: [
          'Prisma',
          'Drizzle ORM',
          'TypeORM',
          'Sequelize',
          'SQLAlchemy',
          'Django ORM',
          'Eloquent',
          'GORM',
          'Hibernate',
          'Entity Framework Core',
        ],
      },
    ],
  },
  {
    id: 'ai-data-automation',
    label: 'AI, Data Science & Automation',
    groups: [
      {
        name: 'Languages',
        items: ['Python', 'R', 'Julia', 'SQL', 'MATLAB'],
      },
      {
        name: 'Machine Learning & Deep Learning',
        items: [
          'PyTorch',
          'TensorFlow',
          'Keras',
          'scikit-learn',
          'XGBoost',
          'LightGBM',
          'JAX',
          'OpenCV',
        ],
      },
      {
        name: 'LLM & AI Agent Frameworks',
        items: [
          'LangChain',
          'LangGraph',
          'LlamaIndex',
          'CrewAI',
          'AutoGen',
          'Hugging Face Transformers',
          'OpenAI SDK',
          'Google Gemini SDK',
          'Anthropic SDK',
          'Ollama',
          'vLLM',
        ],
      },
      {
        name: 'Data Engineering & Analytics',
        items: [
          'Pandas',
          'Polars',
          'NumPy',
          'Apache Spark',
          'Apache Kafka',
          'Apache Airflow',
          'dbt',
          'DuckDB',
          'Snowflake',
          'BigQuery',
        ],
      },
      {
        name: 'Workflow Automation',
        items: ['n8n', 'Zapier API', 'Make', 'Temporal', 'Trigger.dev'],
      },
    ],
  },
  {
    id: 'embedded-iot',
    label: 'Embedded Systems, IoT & Hardware',
    groups: [
      {
        name: 'Languages',
        items: ['C', 'C++', 'MicroPython', 'CircuitPython', 'Rust (Embedded)', 'Assembly'],
      },
      {
        name: 'Platforms & Boards',
        items: [
          'Arduino',
          'ESP-IDF (ESP32/ESP8266)',
          'STM32',
          'Raspberry Pi',
          'RP2040 (Pico)',
          'Zephyr RTOS',
          'FreeRTOS',
          'PlatformIO',
        ],
      },
      {
        name: 'Protocols & Connectivity',
        items: [
          'MQTT',
          'Modbus (RTU/TCP)',
          'RS485',
          'I2C',
          'SPI',
          'UART',
          'BLE (Bluetooth Low Energy)',
          'LoRaWAN',
          'Zigbee',
          'Matter',
          'CoAP',
          'HTTP/HTTPS',
        ],
      },
    ],
  },
  {
    id: 'game-interactive-3d',
    label: 'Game Development & Interactive 3D',
    groups: [
      {
        name: 'Engines',
        items: [
          'Unity (C#)',
          'Unreal Engine (C++ / Blueprints)',
          'Godot (GDScript / C#)',
          'Bevy (Rust)',
          'GameMaker',
          'Construct',
        ],
      },
      {
        name: 'Web 3D & Graphics',
        items: [
          'Three.js',
          'React Three Fiber',
          'Babylon.js',
          'WebGL',
          'WebGPU',
          'PixiJS',
          'Phaser',
          'GLSL Shaders',
        ],
      },
    ],
  },
  {
    id: 'devops-cloud',
    label: 'DevOps, Cloud & Deployment',
    groups: [
      {
        name: 'Containers & Orchestration',
        items: ['Docker', 'Kubernetes', 'Podman', 'Helm', 'Docker Compose'],
      },
      {
        name: 'Cloud Providers',
        items: [
          'AWS',
          'Google Cloud Platform (GCP)',
          'Microsoft Azure',
          'DigitalOcean',
          'Linode',
          'Vultr',
          'Alibaba Cloud',
        ],
      },
      {
        name: 'PaaS & Edge Hosting',
        items: [
          'Vercel',
          'Netlify',
          'Cloudflare Workers / Pages',
          'Railway',
          'Fly.io',
          'Render',
          'Coolify',
        ],
      },
      {
        name: 'CI/CD & Automation',
        items: ['GitHub Actions', 'GitLab CI', 'Jenkins', 'CircleCI', 'ArgoCD'],
      },
      {
        name: 'Infrastructure as Code (IaC)',
        items: ['Terraform', 'OpenTofu', 'Pulumi', 'Ansible'],
      },
      {
        name: 'Monitoring & Observability',
        items: ['Grafana', 'Prometheus', 'Sentry', 'Datadog', 'OpenTelemetry', 'Loki'],
      },
    ],
  },
  {
    id: 'testing-qa',
    label: 'Testing & Quality Assurance',
    groups: [
      {
        name: 'Unit & Integration',
        items: [
          'Jest',
          'Vitest',
          'Mocha',
          'Pytest',
          'JUnit',
          'Go test',
          'PHPUnit',
          'Pest',
          'RSpec',
        ],
      },
      {
        name: 'End-to-End (E2E)',
        items: ['Playwright', 'Cypress', 'Puppeteer', 'Selenium', 'Appium'],
      },
      {
        name: 'Linting & Formatting',
        items: ['ESLint', 'Prettier', 'Biome', 'Ruff', 'Black', 'Clippy'],
      },
    ],
  },
];

export const ALL_TECH_ITEMS = Array.from(
  new Set(
    TECH_CATEGORIES.flatMap((category) =>
      category.groups.flatMap((group) => group.items)
    )
  )
);

export const CODING_AGENTS = [
  // AI IDE & Editors
  { id: 'antigravity', label: 'Antigravity' },
  { id: 'cursor', label: 'Cursor' },
  { id: 'windsurf', label: 'Windsurf (Codeium)' },
  { id: 'copilot', label: 'GitHub Copilot' },
  { id: 'trae', label: 'Trae' },
  { id: 'zed-ai', label: 'Zed AI' },
  { id: 'jetbrains-ai', label: 'JetBrains AI / Junie' },

  // CLI & Terminal Agents
  { id: 'claude-code', label: 'Claude Code' },
  { id: 'codex', label: 'OpenAI Codex CLI' },
  { id: 'gemini-cli', label: 'Gemini CLI' },
  { id: 'opencode', label: 'Opencode' },
  { id: 'aider', label: 'Aider' },
  { id: 'goose', label: 'Goose' },

  // VS Code Extensions & Autonomous Agents
  { id: 'cline', label: 'Cline' },
  { id: 'roo-code', label: 'Roo Code' },
  { id: 'continue', label: 'Continue.dev' },
  { id: 'amazon-q', label: 'Amazon Q Developer' },
  { id: 'augment', label: 'Augment Code' },
  { id: 'sourcegraph-cody', label: 'Sourcegraph Cody' },
  { id: 'blackbox', label: 'Blackbox AI' },
  { id: 'qwen-code', label: 'Qwen Code' },

  // Cloud / Web & Full-Stack Agents
  { id: 'devin', label: 'Devin' },
  { id: 'jules', label: 'Google Jules' },
  { id: 'v0', label: 'v0 (Vercel)' },
  { id: 'bolt', label: 'Bolt.new' },
  { id: 'lovable', label: 'Lovable' },
  { id: 'replit-agent', label: 'Replit Agent' },

  // Fallback
  { id: 'generic', label: 'Generic AI Agent' },
];

