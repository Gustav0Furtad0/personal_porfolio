export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  description: string;
  challenge: string;
  solution: string;
  technologies: string[];
  keyHighlights?: string[];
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
    subtitle: "Ecossistema de Microsserviços, APIs de Larga Escala e Extensões Corporativas",
    category: "Arquitetura FullStack & Microsserviços",
    year: "2024 — Atual",
    description: "Conjunto de serviços escaláveis e ferramentas internas desenvolvido na EtherCity (Internal Solutions) para automatizar fluxos operacionais, integrar serviços heterogêneos e potencializar a produtividade de toda a organização.",
    challenge: "Processamento de requisições concorrentes em larga escala, integração entre múltiplos sistemas e necessidade de ferramentas ágeis integradas ao fluxo de trabalho da equipe.",
    solution: "Arquitetura orientada a microsserviços em Python (FastAPI/Flask) e TypeScript, aliada a extensões para Chrome e interfaces modernas em React com comunicação via WebSockets e REST.",
    technologies: ["Python", "FastAPI", "Flask", "TypeScript", "React", "Chrome Extensions", "PostgreSQL", "Docker"],
    keyHighlights: [
      "Serviços em produção sustentando fluxos operacionais críticos",
      "Extensões customizadas para Chrome integradas ao dia a dia da equipe",
      "Otimizações intensivas em Python para redução de consumo de CPU e I/O",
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
    subtitle: "Orquestração de Agentes Operadores de Computador com Modelos Locais",
    category: "Inteligência Artificial & Agentes (CUA)",
    year: "2024 — 2025",
    description: "Harness e pipeline autônomo para execução e validação de agentes Computer-Using (CUA), operando com modelos locais de visão e linguagem para automação de tarefas complexas com privacidade e controle total.",
    challenge: "Garantir previsibilidade, resiliência na navegação visual, controle de estado e gerenciamento de filas de inferência sem travamentos de GPU/CPU.",
    solution: "Construção de harness em Python com filas de inferência assíncronas, fine-tuning pontual de prompts e modelos locais, e mecanismos de retry e validação contínua de ações.",
    technologies: ["Python", "CUA Agents", "Local LLMs / Vision", "Fine-Tuning", "Inference Queues", "Playwright"],
    keyHighlights: [
      "Operação autônoma orientada por visão computacional e modelos locais",
      "Harness de testes e benchmarks para validação de ações do agente",
      "Filas assíncronas dedicadas para controle de inferência",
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
    subtitle: "Extração Estruturada de PDFs/CSVs e Busca Indexada no Elasticsearch",
    category: "Mineração de Dados & Indexação",
    year: "2024 — 2025",
    description: "Pipeline automatizado de OCR e mineração massiva de dados para conversão de documentos complexos (PDFs, relatórios, faturas, planilhas CSV) em dados normalizados e pesquisáveis.",
    challenge: "Estruturar documentos não padronizados, mitigar erros de OCR em grande volume e permitir buscas de texto completo instantâneas em milhões de registros.",
    solution: "Extração paralela com OCR em Python, sanitização de dados com Pandas, persistência relacional no PostgreSQL e indexação para buscas rápidas no Elasticsearch.",
    technologies: ["Python", "OCR Engines", "Elasticsearch", "PostgreSQL", "MongoDB", "Pandas", "Web Scraping"],
    keyHighlights: [
      "Extração paralela de PDFs, faturas e arquivos estruturados/não estruturados",
      "Busca de texto completo e filtros avançados no Elasticsearch",
      "Sanitização e exportação automatizada para bancos relacionais e NoSQL",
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
    subtitle: "Arquitetura Distribuída de Cache Redis e Mensageria Assíncrona",
    category: "Engenharia de Performance & Backend",
    year: "2023 — 2024",
    description: "Camada de aceleração de dados e desacoplamento de serviços críticos através de estratégias avançadas de caching em memória e processamento em background.",
    challenge: "Prevenir saturação do banco de dados relacional durante picos de acesso e assegurar que tarefas pesadas não impactem o tempo de resposta das APIs.",
    solution: "Implementação de cache multicamadas com Redis, invalidação inteligente, filas de mensageria assíncronas e otimização de índices em bancos PostgreSQL e MySQL.",
    technologies: ["Redis", "PostgreSQL", "MySQL", "Node.js", "Python", "Docker", "RabbitMQ/Celery"],
    keyHighlights: [
      "Redução drástica de queries redundantes no banco de dados principal",
      "Desacoplamento de tarefas pesadas via workers em background",
      "Controle de concorrência e rate limiting distribuído",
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
    subtitle: "Sistema Web em Flask para Gestão de Prontuários e Atendimento Médico",
    category: "FullStack / Flask / Saúde",
    year: "2023",
    description: "Aplicação web desenvolvida para organização de prontuários de pacientes, agendamentos e histórico clínico, combinando segurança de dados e interface prática para profissionais de saúde.",
    challenge: "Centralizar dados clínicos sensíveis garantindo confidencialidade, facilidade de uso e alta velocidade de consulta.",
    solution: "Arquitetura em Flask com banco relacional, rotas de consulta otimizadas e interface web responsiva.",
    technologies: ["Python", "Flask", "SQLite / PostgreSQL", "JavaScript", "HTML5", "CSS3"],
    keyHighlights: [
      "Modelagem relacional para prontuários e históricos médicos",
      "Interface limpa e acessível para rotinas de consultório",
      "Projeto open source disponível no GitHub",
    ],
    links: {
      github: "https://github.com/Gustav0furtad0/MediDOC-Flask",
    },
    accentColor: "#ec4899",
    isFeatured: false,
  },
];
