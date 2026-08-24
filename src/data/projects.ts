export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  titleEn?: string;
  subtitle: string;
  subtitleEn?: string;
  category: string;
  categoryEn?: string;
  year: string;
  description: string;
  descriptionEn?: string;
  challenge: string;
  challengeEn?: string;
  solution: string;
  solutionEn?: string;
  technologies: string[];
  keyHighlights?: string[];
  keyHighlightsEn?: string[];
  links?: {
    github?: string;
    live?: string;
    docs?: string;
  };
  accentColor?: string;
  isFeatured?: boolean;
}

export const projectsData: ProjectItem[] = [
  {
    id: "ethercity-internal-solutions",
    number: "01",
    title: "EtherCity Core Services & Internal Tools",
    titleEn: "EtherCity Core Services & Internal Tools",
    subtitle: "Ecossistema de Microsserviços, APIs de Larga Escala e Extensões Corporativas",
    subtitleEn: "Microservices Ecosystem, High-Throughput APIs & Enterprise Browser Extensions",
    category: "Arquitetura FullStack & Microsserviços",
    categoryEn: "FullStack Architecture & Microservices",
    year: "2024 — Atual",
    description: "Conjunto de serviços escaláveis e ferramentas internas desenvolvido na EtherCity (Internal Solutions) para automatizar fluxos operacionais, integrar serviços heterogêneos e potencializar a produtividade de toda a organização.",
    descriptionEn: "Scalable service suite and internal tools engineered at EtherCity (Internal Solutions) to automate operational workflows, integrate heterogeneous services, and supercharge enterprise productivity.",
    challenge: "Processamento de requisições concorrentes em larga escala, integração entre múltiplos sistemas e necessidade de ferramentas ágeis integradas ao fluxo de trabalho da equipe.",
    challengeEn: "Processing high-concurrency requests across distributed nodes, integrating legacy endpoints, and delivering intuitive in-browser tools for team workflows.",
    solution: "Arquitetura orientada a microsserviços em Python (FastAPI/Flask) e TypeScript, aliada a extensões para Chrome e interfaces modernas em React com comunicação via WebSockets e REST.",
    solutionEn: "Microservice architecture in Python (FastAPI/Flask) and TypeScript, coupled with custom Chrome extensions and React interfaces communicating via REST and WebSockets.",
    technologies: ["Python", "FastAPI", "Flask", "TypeScript", "React", "Chrome Extensions", "PostgreSQL", "Docker"],
    keyHighlights: [
      "Serviços em produção sustentando fluxos operacionais críticos",
      "Extensões customizadas para Chrome integradas ao dia a dia da equipe",
      "Otimizações intensivas em Python para redução de consumo de CPU e I/O",
    ],
    keyHighlightsEn: [
      "Production services sustaining mission-critical operational pipelines",
      "Custom Chrome browser extensions integrated into daily workflows",
      "Intensive Python profiling to slash CPU overhead and I/O wait times",
    ],
    links: {
      github: "https://github.com/Gustav0furtad0",
    },
    accentColor: "#f59e0b",
    isFeatured: true,
  },
  {
    id: "cua-autonomous-harness",
    number: "02",
    title: "CUA Autonomous Harness & Local AI Engine",
    titleEn: "CUA Autonomous Harness & Local AI Engine",
    subtitle: "Orquestração de Agentes Operadores de Computador com Modelos Locais",
    subtitleEn: "Orchestration of Computer-Using Agents with Local Vision & Language Models",
    category: "Inteligência Artificial & Agentes (CUA)",
    categoryEn: "Artificial Intelligence & Autonomous Agents (CUA)",
    year: "2024 — 2025",
    description: "Harness e pipeline autônomo para execução e validação de agentes Computer-Using (CUA), operando com modelos locais de visão e linguagem para automação de tarefas complexas com privacidade e controle total.",
    descriptionEn: "Autonomous test harness and execution pipeline for Computer-Using Agents (CUA), running local vision and language models for zero-leakage workflow automation.",
    challenge: "Garantir previsibilidade, resiliência na navegação visual, controle de estado e gerenciamento de filas de inferência sem travamentos de GPU/CPU.",
    challengeEn: "Ensuring action determinism, resilient visual coordinate navigation, state machine recovery, and GPU/CPU inference queue load balancing.",
    solution: "Construção de harness em Python com filas de inferência assíncronas, fine-tuning pontual de prompts e modelos locais, e mecanismos de retry e validação contínua de ações.",
    solutionEn: "Python-based harness with asynchronous inference dispatch, prompt engineering, local model fine-tuning, and automated visual action validation.",
    technologies: ["Python", "CUA Agents", "Local LLMs / Vision", "Fine-Tuning", "Inference Queues", "Playwright"],
    keyHighlights: [
      "Operação autônoma orientada por visão computacional e modelos locais",
      "Harness de testes e benchmarks para validação de ações do agente",
      "Filas assíncronas dedicadas para controle de inferência",
    ],
    keyHighlightsEn: [
      "Autonomous workflows driven by computer vision and local open models",
      "Test harness and benchmark evaluation suites for agent reliability",
      "Dedicated async priority queues for inference and GPU dispatch",
    ],
    links: {
      github: "https://github.com/Gustav0furtad0",
    },
    accentColor: "#38bdf8",
    isFeatured: true,
  },
  {
    id: "ocr-data-mining-pipeline",
    number: "03",
    title: "Massive Data Mining & OCR Pipeline",
    titleEn: "Massive Data Mining & OCR Pipeline",
    subtitle: "Extração Estruturada de PDFs/CSVs e Busca Indexada no Elasticsearch",
    subtitleEn: "Structured PDF/CSV Data Extraction & Elasticsearch Search Indexing",
    category: "Mineração de Dados & Indexação",
    categoryEn: "Data Mining & Search Indexing",
    year: "2024 — 2025",
    description: "Pipeline automatizado de OCR e mineração massiva de dados para conversão de documentos complexos (PDFs, relatórios, faturas, planilhas CSV) em dados normalizados e pesquisáveis.",
    descriptionEn: "Automated OCR extraction pipeline converting complex unstructured documents (PDFs, financial invoices, spreadsheets) into clean, queryable datasets.",
    challenge: "Estruturar documentos não padronizados, mitigar erros de OCR em grande volume e permitir buscas de texto completo instantâneas em milhões de registros.",
    challengeEn: "Normalizing noisy multi-format documents, correcting OCR artifacts at scale, and powering instant full-text searches across millions of records.",
    solution: "Extração paralela com OCR em Python, sanitização de dados com Pandas, persistência relacional no PostgreSQL e indexação para buscas rápidas no Elasticsearch.",
    solutionEn: "Parallelized Python OCR pipeline, automated Pandas sanitization, relational persistence in PostgreSQL, and full-text indexation in Elasticsearch.",
    technologies: ["Python", "OCR Engines", "Elasticsearch", "PostgreSQL", "MongoDB", "Pandas", "Web Scraping"],
    keyHighlights: [
      "Extração paralela de PDFs, faturas e arquivos estruturados/não estruturados",
      "Busca de texto completo e filtros avançados no Elasticsearch",
      "Sanitização e exportação automatizada para bancos relacionais e NoSQL",
    ],
    keyHighlightsEn: [
      "Parallelized multi-format extraction (PDFs, invoices, tables, images)",
      "Instant full-text indexing and advanced filtering in Elasticsearch",
      "Automated sanitization and export to relational and NoSQL storage",
    ],
    links: {
      github: "https://github.com/Gustav0furtad0",
    },
    accentColor: "#a855f7",
    isFeatured: true,
  },
  {
    id: "caching-queue-architecture",
    number: "04",
    title: "High-Throughput Caching & Queue Engine",
    titleEn: "High-Throughput Caching & Queue Engine",
    subtitle: "Arquitetura Distribuída de Cache Redis e Mensageria Assíncrona",
    subtitleEn: "Distributed Redis Caching Architecture & Asynchronous Messaging",
    category: "Engenharia de Performance & Backend",
    categoryEn: "Performance Engineering & Backend",
    year: "2023 — 2024",
    description: "Camada de aceleração de dados e desacoplamento de serviços críticos através de estratégias avançadas de caching em memória e processamento em background.",
    descriptionEn: "Data acceleration layer and service decoupling designed through in-memory multi-tier caching and distributed background processing.",
    challenge: "Prevenir saturação do banco de dados relacional durante picos de acesso e assegurar que tarefas pesadas não impactem o tempo de resposta das APIs.",
    challengeEn: "Preventing relational database connection exhaustion during peak loads and offloading heavy tasks without degrading HTTP response times.",
    solution: "Implementação de cache multicamadas com Redis, invalidação inteligente, filas de mensageria assíncronas e otimização de índices em bancos PostgreSQL e MySQL.",
    solutionEn: "Multi-tier caching with Redis, intelligent key invalidation, async message queues, and query index tuning on PostgreSQL and MySQL.",
    technologies: ["Redis", "PostgreSQL", "MySQL", "Node.js", "Python", "Docker", "RabbitMQ/Celery"],
    keyHighlights: [
      "Redução drástica de queries redundantes no banco de dados principal",
      "Desacoplamento de tarefas pesadas via workers em background",
      "Controle de concorrência e rate limiting distribuído",
    ],
    keyHighlightsEn: [
      "Substantial elimination of redundant queries to primary database",
      "Decoupling of compute-heavy tasks via background worker fleets",
      "Distributed concurrency control and rate limiting",
    ],
    links: {
      github: "https://github.com/Gustav0furtad0",
    },
    accentColor: "#10b981",
    isFeatured: true,
  },
  {
    id: "medidoc-health-system",
    number: "05",
    title: "MediDOC — Clinical Management System",
    titleEn: "MediDOC — Clinical Management System",
    subtitle: "Sistema Web em Flask para Gestão de Prontuários e Atendimento Médico",
    subtitleEn: "Flask Web Application for Patient Records & Clinical Management",
    category: "FullStack / Flask / Saúde",
    categoryEn: "FullStack / Flask / Healthcare",
    year: "2023",
    description: "Aplicação web desenvolvida para organização de prontuários de pacientes, agendamentos e histórico clínico, combinando segurança de dados e interface prática para profissionais de saúde.",
    descriptionEn: "Web application developed for managing electronic medical records, appointments, and patient histories with clean role-based data isolation.",
    challenge: "Centralizar dados clínicos sensíveis garantindo confidencialidade, facilidade de uso e alta velocidade de consulta.",
    challengeEn: "Centralizing sensitive medical records while ensuring strict privacy, intuitive clinical UX, and fast consultation lookups.",
    solution: "Arquitetura em Flask com banco relacional, rotas de consulta otimizadas e interface web responsiva.",
    solutionEn: "Flask MVC architecture backed by relational storage, optimized indexing, and an accessible responsive UI.",
    technologies: ["Python", "Flask", "SQLite / PostgreSQL", "JavaScript", "HTML5", "CSS3"],
    keyHighlights: [
      "Modelagem relacional para prontuários e históricos médicos",
      "Interface limpa e acessível para rotinas de consultório",
      "Projeto open source disponível no GitHub",
    ],
    keyHighlightsEn: [
      "Relational schema for clinical histories and patient appointments",
      "Clean, accessible interface designed for medical workflows",
      "Open source repository published on GitHub",
    ],
    links: {
      github: "https://github.com/Gustav0furtad0/MediDOC-Flask",
    },
    accentColor: "#ec4899",
    isFeatured: false,
  },
];
