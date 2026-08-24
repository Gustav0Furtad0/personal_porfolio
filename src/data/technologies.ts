export interface TechnologyCategory {
  id: string;
  number: string;
  name: string;
  tagline: string;
  items: TechnologyItem[];
}

export interface TechnologyItem {
  name: string;
  role: string;
  isPrimary?: boolean;
  tag?: string;
}

export const technologyCategories: TechnologyCategory[] = [
  {
    id: "backend-languages",
    number: "01",
    name: "Backend, APIs & Linguagens",
    tagline: "Engenharia de Alta Performance & Baixa Latência",
    items: [
      { name: "Python", role: "Backend & IA", isPrimary: true, tag: "Primary" },
      { name: "FastAPI", role: "APIs Assíncronas", isPrimary: true, tag: "High Perf" },
      { name: "Flask", role: "Microsserviços", isPrimary: true },
      { name: "Django", role: "Sistemas Robustos" },
      { name: "TypeScript", role: "Tipagem Estática", isPrimary: true, tag: "Primary" },
      { name: "JavaScript (ESNext)", role: "Web & Node.js", isPrimary: true },
      { name: "Node.js & Express", role: "Runtime HTTP", isPrimary: true },
      { name: "Rust & Go", role: "Concorrência Máxima", tag: "Learning" },
    ],
  },
  {
    id: "database-cache",
    number: "02",
    name: "Bancos de Dados, Cache & Filas",
    tagline: "Persistência & Aceleração em Memória",
    items: [
      { name: "Redis", role: "Cache Distribuído & Filas", isPrimary: true, tag: "In-Memory" },
      { name: "Elasticsearch", role: "Busca em Texto Completo", isPrimary: true, tag: "Search" },
      { name: "PostgreSQL", role: "Banco Principal & ACID", isPrimary: true, tag: "Relational" },
      { name: "MongoDB", role: "NoSQL & Documentos" },
      { name: "MySQL", role: "Modelagem Relacional" },
      { name: "SQLite", role: "Persistência Embutida" },
      { name: "Filas Assíncronas", role: "Workers & Background Jobs", isPrimary: true, tag: "Queues" },
    ],
  },
  {
    id: "ai-automation-cloud",
    number: "03",
    name: "IA, Automação, Cloud & DevOps",
    tagline: "Agentes CUA, Modelos Locais & Nuvem",
    items: [
      { name: "CUA (Computer-Using)", role: "Agentes Autônomos", isPrimary: true, tag: "AI Agent" },
      { name: "Modelos Locais & Vision", role: "Inferência Privada", isPrimary: true, tag: "Local AI" },
      { name: "Test Harness de IA", role: "Ambiente de Execução", isPrimary: true },
      { name: "Fine-Tuning & Prompts", role: "Especialização de LLMs" },
      { name: "Docker & Kubernetes", role: "Containers & Orquestração", isPrimary: true, tag: "DevOps" },
      { name: "Cloudflare & AWS", role: "Multi-Cloud & Edge", isPrimary: true },
      { name: "Oracle Cloud & GCP", role: "Infraestrutura Cloud" },
      { name: "Linux (Debian/Ubuntu/WSL)", role: "Administração de Servidores", isPrimary: true, tag: "Linux" },
      { name: "Home Server & NAS", role: "Self-Hosting", tag: "Infra" },
      { name: "Playwright & OCR", role: "Automação & Extração", isPrimary: true },
      { name: "React & Tailwind CSS", role: "Interfaces Web", isPrimary: true },
      { name: "Chrome Extensions", role: "Ferramentas de Navegador" },
    ],
  },
];
