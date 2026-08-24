export interface ExperienceItem {
  id: string;
  period: string;
  periodEn?: string;
  startMonthYear: string;
  endMonthYear: string;
  role: string;
  roleEn?: string;
  company: string;
  location: string;
  locationEn?: string;
  companySubtitle?: string;
  companySubtitleEn?: string;
  badge?: string;
  badgeEn?: string;
  isCurrent?: boolean;
  description: string;
  descriptionEn?: string;
  highlights: string[];
  highlightsEn?: string[];
  skills: string[];
}

export const experiencesData: ExperienceItem[] = [
  {
    id: "ethercity-fullstack-3",
    period: "Set/2025 → Presente",
    periodEn: "Sep/2025 → Present",
    startMonthYear: "Set 2025",
    endMonthYear: "Atual",
    role: "Desenvolvedor Full-Stack III",
    roleEn: "Full-Stack Software Engineer III",
    company: "EtherCity",
    location: "São Paulo, Brasil (Remoto)",
    locationEn: "São Paulo, Brazil (Remote)",
    badge: "Posição Atual",
    badgeEn: "Current Role",
    isCurrent: true,
    description: "Liderança técnica no desenvolvimento de serviços de larga escala, automação avançada com IA (CUA - Computer-Using Agents com modelos locais), construção de harness de execução, orquestração de filas e otimização intensiva de código em Python e TypeScript.",
    descriptionEn: "Technical leadership in large-scale services engineering, advanced AI automation (CUA - Computer-Using Agents with local models), test harness architecture, queue orchestration, and intensive code optimization in Python and TypeScript.",
    highlights: [
      "Arquitetura e engenharia de APIs e serviços escaláveis com FastAPI, Flask e TypeScript.",
      "Implementação de processos de automação com CUA utilizando modelos locais e construção de harness.",
      "Gerenciamento de filas de tarefas, microsserviços, cache distribuído com Redis e consultas indexadas no Elasticsearch.",
      "Otimização contínua de performance e consumo de recursos em escala de produção.",
    ],
    highlightsEn: [
      "Architecture and engineering of scalable APIs and services with FastAPI, Flask, and TypeScript.",
      "Implementation of CUA autonomous workflows using local models and test harness construction.",
      "Task queue management, microservices, distributed caching with Redis, and Elasticsearch indexing.",
      "Continuous optimization of performance, latency, and CPU/memory footprint in production.",
    ],
    skills: ["Python", "TypeScript", "CUA / IA Local", "FastAPI", "Redis", "Elasticsearch", "PostgreSQL", "Docker", "Filas Assíncronas"],
  },
  {
    id: "ethercity-fullstack-2",
    period: "Jan/2025 → Ago/2025",
    periodEn: "Jan/2025 → Aug/2025",
    startMonthYear: "Jan 2025",
    endMonthYear: "Ago 2025",
    role: "Desenvolvedor Full-Stack II",
    roleEn: "Full-Stack Software Engineer II",
    company: "EtherCity",
    location: "São Paulo, Brasil",
    locationEn: "São Paulo, Brazil",
    description: "Desenvolvimento fullstack com foco em Python e JavaScript/TypeScript, atuando com Flask, PostgreSQL, Elasticsearch e MongoDB para criar aplicações web robustas e serviços com alta disponibilidade.",
    descriptionEn: "Fullstack software development focusing on Python and JavaScript/TypeScript, utilizing Flask, PostgreSQL, Elasticsearch, and MongoDB to build resilient web applications and highly available services.",
    highlights: [
      "Desenvolvimento de pipelines de OCR e mineração massiva de dados (PDFs, CSVs) com rotinas de limpeza e normalização.",
      "Criação de ferramentas de backoffice, web scrapers resilientes e sistemas internos de alta produtividade.",
      "Integração e indexação em Elasticsearch para busca de texto completo ultrarrápida.",
    ],
    highlightsEn: [
      "Development of OCR and massive data mining pipelines (PDFs, CSVs) with automated cleaning and normalization.",
      "Engineering resilient backoffice tools, web scrapers, and internal high-productivity systems.",
      "Elasticsearch full-text search indexing and high-throughput querying.",
    ],
    skills: ["Python", "Flask", "PostgreSQL", "Elasticsearch", "MongoDB", "OCR / PDF", "Web Scraping", "JavaScript"],
  },
  {
    id: "ethercity-intern",
    period: "Dez/2023 → Jan/2025",
    periodEn: "Dec/2023 → Jan/2025",
    startMonthYear: "Dez 2023",
    endMonthYear: "Jan 2025",
    role: "Estagiário de Desenvolvimento",
    roleEn: "Software Engineering Intern",
    company: "EtherCity",
    location: "São Paulo, Brasil",
    locationEn: "São Paulo, Brazil",
    companySubtitle: "Departamento de Internal Solutions",
    companySubtitleEn: "Internal Solutions Department",
    description: "Atuação no departamento de Internal Solutions, desenvolvendo ferramentas, extensões e soluções para destravar gargalos operacionais e otimizar processos de toda a empresa.",
    descriptionEn: "Work in the Internal Solutions team developing web tools, browser extensions, and custom software to eliminate operational bottlenecks across the company.",
    highlights: [
      "Desenvolvimento de ferramentas de uso interno (Web, Desktop e Extensões Chrome).",
      "Análise e estruturação de dados para tomadas de decisão técnicas.",
      "Promoção consecutiva na carreira com base em consistência de entregas e domínio de stack.",
    ],
    highlightsEn: [
      "Development of internal productivity tools (Web, Desktop, and Chrome Extensions).",
      "Data mining and structuring for technical decision-making.",
      "Consecutive promotions based on delivery consistency and software mastery.",
    ],
    skills: ["Python", "JavaScript", "Chrome Extensions", "Internal Tools", "SQL", "Análise de Dados"],
  },
  {
    id: "branet-tecnico",
    period: "Out/2021 → Dez/2023",
    periodEn: "Oct/2021 → Dec/2023",
    startMonthYear: "Out 2021",
    endMonthYear: "Dez 2023",
    role: "Técnico de TI",
    roleEn: "IT & Systems Infrastructure Technician",
    company: "Branet Gestão de Logística em Saúde",
    location: "Juiz de Fora, MG",
    locationEn: "Juiz de Fora, MG (Brazil)",
    companySubtitle: "Logística em Saúde (Missão Crítica)",
    companySubtitleEn: "Healthcare Logistics (Mission Critical)",
    description: "Mais de 2 anos de atuação na gestão de infraestrutura de TI em ambiente hospitalar/saúde, desenvolvendo os primeiros scripts de automação em Python e sustentando sistemas críticos.",
    descriptionEn: "Over 2 years managing mission-critical healthcare IT infrastructure, authoring Python automation scripts, and sustaining high-availability hospital systems.",
    highlights: [
      "Desenvolvimento de scripts em Python para automação de relatórios, extração e atualização de dados.",
      "Manutenção e infraestrutura de redes, suporte Help Desk e atendimento presencial e remoto.",
      "Suporte e homologação no sistema web da empresa desenvolvido em Java.",
      "Gestão de impressoras térmicas industriais Zebra, impressoras a laser e equipamentos hospitalares.",
    ],
    highlightsEn: [
      "Authored Python scripts to automate report generation, data extraction, and ETL routines.",
      "Network infrastructure maintenance, remote and on-site mission-critical troubleshooting.",
      "System support and testing for internal enterprise Java web platform.",
      "Management and calibration of industrial Zebra thermal barcode printers and hospital hardware.",
    ],
    skills: ["Python Scripts", "Infraestrutura & Redes", "Sistemas Hospitalares", "Linux / Windows", "Troubleshooting"],
  },
  {
    id: "atendemicro",
    period: "Jan/2021 → Out/2021",
    periodEn: "Jan/2021 → Oct/2021",
    startMonthYear: "Jan 2021",
    endMonthYear: "Out 2021",
    role: "Assistente Administrativo & TI",
    roleEn: "Administrative & IT Assistant",
    company: "AtendeMicro",
    location: "São João Nepomuceno, MG",
    locationEn: "São João Nepomuceno, MG (Brazil)",
    description: "Atendimento técnico a clientes, manutenção e reparo de computadores e equipamentos eletrônicos, e apoio em rotinas operacionais.",
    descriptionEn: "Hardware maintenance and diagnostics for computers and electronics, customer technical support, and operational routines.",
    highlights: [
      "Manutenção, reparo, limpeza e atualização de computadores e hardwares.",
      "Atendimento presencial e remoto focado em resolução rápida de problemas.",
    ],
    highlightsEn: [
      "Hardware repair, cleaning, component upgrades, and diagnostics.",
      "Customer-facing technical troubleshooting and fast issue resolution.",
    ],
    skills: ["Hardware & TI", "Suporte ao Cliente", "Manutenção de Sistemas"],
  },
];
