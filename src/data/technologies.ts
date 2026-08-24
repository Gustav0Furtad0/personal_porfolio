export interface TechnologyCategory {
  id: string;
  number: string;
  name: string;
  nameEn?: string;
  tagline: string;
  taglineEn?: string;
  items: TechnologyItem[];
}

export interface TechnologyItem {
  name: string;
  role: string;
  roleEn?: string;
  isPrimary?: boolean;
  tag?: string;
}

export const technologyCategories: TechnologyCategory[] = [
  {
    id: "backend-languages",
    number: "01",
    name: "Backend, APIs & Linguagens",
    nameEn: "Backend, APIs & Languages",
    tagline: "Engenharia de Alta Performance & Baixa Latência",
    taglineEn: "High-Performance Engineering & Low Latency",
    items: [
      { name: "Python", role: "Backend & IA", roleEn: "Backend & AI", isPrimary: true, tag: "Primary" },
      { name: "FastAPI", role: "APIs Assíncronas", roleEn: "Async APIs", isPrimary: true, tag: "High Perf" },
      { name: "Flask", role: "Microsserviços", roleEn: "Microservices", isPrimary: true },
      { name: "Django", role: "Sistemas Robustos", roleEn: "Robust Systems" },
      { name: "TypeScript", role: "Tipagem Estática", roleEn: "Static Typing", isPrimary: true, tag: "Primary" },
      { name: "JavaScript (ESNext)", role: "Web & Node.js", roleEn: "Web & Node.js", isPrimary: true },
      { name: "Node.js & Express", role: "Runtime HTTP", roleEn: "HTTP Runtime", isPrimary: true },
      { name: "Rust & Go", role: "Concorrência Máxima", roleEn: "Max Concurrency", tag: "Learning" },
    ],
  },
  {
    id: "database-cache",
    number: "02",
    name: "Bancos de Dados, Cache & Filas",
    nameEn: "Databases, Caching & Queues",
    tagline: "Persistência & Aceleração em Memória",
    taglineEn: "Persistence & In-Memory Acceleration",
    items: [
      { name: "Redis", role: "Cache Distribuído & Filas", roleEn: "Distributed Cache & Queues", isPrimary: true, tag: "In-Memory" },
      { name: "Elasticsearch", role: "Busca em Texto Completo", roleEn: "Full-Text Search", isPrimary: true, tag: "Search" },
      { name: "PostgreSQL", role: "Banco Principal & ACID", roleEn: "Primary DB & ACID", isPrimary: true, tag: "Relational" },
      { name: "MongoDB", role: "NoSQL & Documentos", roleEn: "NoSQL & Documents" },
      { name: "MySQL", role: "Modelagem Relacional", roleEn: "Relational Modeling" },
      { name: "SQLite", role: "Persistência Embutida", roleEn: "Embedded Storage" },
      { name: "Filas Assíncronas", role: "Workers & Background Jobs", roleEn: "Workers & Background Jobs", isPrimary: true, tag: "Queues" },
    ],
  },
  {
    id: "ai-automation-cloud",
    number: "03",
    name: "IA, Automação, Cloud & DevOps",
    nameEn: "AI, Automation, Cloud & DevOps",
    tagline: "Agentes CUA, Modelos Locais & Nuvem",
    taglineEn: "CUA Agents, Local Models & Multi-Cloud",
    items: [
      { name: "CUA (Computer-Using)", role: "Agentes Autônomos", roleEn: "Autonomous Agents", isPrimary: true, tag: "AI Agent" },
      { name: "Modelos Locais & Vision", role: "Inferência Privada", roleEn: "Private Inference", isPrimary: true, tag: "Local AI" },
      { name: "Test Harness de IA", role: "Ambiente de Execução", roleEn: "Execution Harness", isPrimary: true },
      { name: "Fine-Tuning & Prompts", role: "Especialização de LLMs", roleEn: "LLM Specialization" },
      { name: "Docker & Kubernetes", role: "Containers & Orquestração", roleEn: "Containers & Orchestration", isPrimary: true, tag: "DevOps" },
      { name: "Cloudflare & AWS", role: "Multi-Cloud & Edge", roleEn: "Multi-Cloud & Edge", isPrimary: true },
      { name: "Oracle Cloud & GCP", role: "Infraestrutura Cloud", roleEn: "Cloud Infrastructure" },
      { name: "Linux (Debian/Ubuntu/WSL)", role: "Administração de Servidores", roleEn: "Server Administration", isPrimary: true, tag: "Linux" },
      { name: "Home Server & NAS", role: "Self-Hosting", roleEn: "Self-Hosting", tag: "Infra" },
      { name: "Playwright & OCR", role: "Automação & Extração", roleEn: "Automation & OCR", isPrimary: true },
      { name: "React & Tailwind CSS", role: "Interfaces Web", roleEn: "Web Interfaces", isPrimary: true },
      { name: "Chrome Extensions", role: "Ferramentas de Navegador", roleEn: "Browser Extensions" },
    ],
  },
];
