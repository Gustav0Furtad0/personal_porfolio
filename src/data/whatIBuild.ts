export interface WhatIBuildItem {
  id: string;
  number: string;
  title: string;
  titleEn?: string;
  subtitle: string;
  subtitleEn?: string;
  description: string;
  descriptionEn?: string;
  capabilities: string[];
  capabilitiesEn?: string[];
  techFocus: string[];
  deliverables: string[];
  deliverablesEn?: string[];
}

export const whatIBuildData: WhatIBuildItem[] = [
  {
    id: "scalable-apis-backends",
    number: "01",
    title: "APIs de Larga Escala & Microsserviços",
    titleEn: "Large-Scale APIs & Microservices",
    subtitle: "Serviços em Python e TS projetados para alta concorrência, baixa sobrecarga e resiliência.",
    subtitleEn: "Python and TS services engineered for high concurrency, low latency, and resilience.",
    description: "Arquitetura e desenvolvimento de APIs RESTful e microsserviços utilizando FastAPI, Flask, Django e Node.js/Express. Foco em arquitetura limpa, segurança, autenticação robusta, desacoplamento e tipagem estrita de ponta a ponta.",
    descriptionEn: "Architecture and implementation of high-throughput RESTful APIs and microservices using FastAPI, Flask, Django, and Node.js/Express. Focused on clean architecture, robust security, strict end-to-end typing, and decoupled design.",
    capabilities: [
      "Design de APIs RESTful de Alta Vazão e Endpoints Assíncronos",
      "Arquitetura de Microsserviços e Monólitos Modulares",
      "Validação Estrita de Schemas e Contratos Tipados",
      "Otimização de I/O Assíncrono e Processamento em Background",
    ],
    capabilitiesEn: [
      "High-Throughput RESTful API Design & Async Endpoints",
      "Microservices & Modular Monolith Architecture",
      "Strict Schema Validation & Typed API Contracts",
      "Async I/O Optimization & Background Processing",
    ],
    techFocus: ["Python", "FastAPI", "Flask", "Django", "TypeScript", "Node.js"],
    deliverables: [
      "APIs Corporativas de Alta Escala",
      "Gateways de Integração e Microsserviços",
      "Backends para Aplicações Críticas",
    ],
    deliverablesEn: [
      "Enterprise High-Scale APIs",
      "Integration Gateways & Microservices",
      "Mission-Critical Backends",
    ],
  },
  {
    id: "performance-caching-queues",
    number: "02",
    title: "Performance, Cache & Gestão de Filas",
    titleEn: "Performance, Caching & Task Queues",
    subtitle: "Otimização de dados massivos, caching multicamadas e mensageria assíncrona.",
    subtitleEn: "Massive data optimization, multi-tier in-memory caching, and asynchronous messaging.",
    description: "Especialista em destravar gargalos de banco de dados e sistemas através de caching inteligente em Redis, busca de texto completo no Elasticsearch e gerenciamento de filas de tarefas assíncronas para processamento concorrente.",
    descriptionEn: "Specialist in eliminating database bottlenecks via multi-tier caching with Redis, full-text search indexing on Elasticsearch, and background worker queues for non-blocking task processing.",
    capabilities: [
      "Caching Distribuído Multicamadas com Redis",
      "Indexação e Busca em Texto Completo com Elasticsearch",
      "Gerenciamento de Filas e Workers em Background",
      "Otimização de Consultas SQL e Modelagem de Dados",
    ],
    capabilitiesEn: [
      "Multi-Tier Distributed Caching with Redis",
      "Elasticsearch Full-Text Search & Indexing",
      "Background Workers & Asynchronous Task Queues",
      "SQL Query Optimization & Database Index Tuning",
    ],
    techFocus: ["Redis", "Elasticsearch", "PostgreSQL", "MongoDB", "MySQL", "SQLite"],
    deliverables: [
      "Arquiteturas de Caching em Memória",
      "Engines de Busca e Indexação Elasticsearch",
      "Pipelines de Filas e Workers Assíncronos",
    ],
    deliverablesEn: [
      "In-Memory Caching Architectures",
      "Elasticsearch Search & Index Engines",
      "Async Queue Pipelines & Background Workers",
    ],
  },
  {
    id: "ai-cua-local-models",
    number: "03",
    title: "IA Aplicada, CUA & Modelos Locais",
    titleEn: "Applied AI, CUA & Local Models",
    subtitle: "Automação autônoma com Computer-Using Agents e engenharia de IA prática.",
    subtitleEn: "Autonomous automation with Computer-Using Agents and real-world AI engineering.",
    description: "Desenvolvimento e orquestração de processos de automação com CUA (Computer-Using Agent) utilizando modelos locais de visão e linguagem, construção de harness de execução confiável, fine-tuning de modelos e gerenciamento de filas de inferência.",
    descriptionEn: "Development and orchestration of CUA (Computer-Using Agent) automation pipelines leveraging local vision/language models, test harness design, prompt engineering, fine-tuning, and inference queue dispatch.",
    capabilities: [
      "Automação de Tarefas com CUA (Computer-Using Agents)",
      "Construção de Test Harness e Ambientes de Execução de IA",
      "Fine-tuning e Otimização de Modelos Locais / Open-Weight",
      "Engenharia de Prompts Estruturados e RAG em Produção",
    ],
    capabilitiesEn: [
      "CUA Task Automation (Computer-Using Agents)",
      "AI Execution Environments & Benchmark Test Harness",
      "Fine-Tuning & Local / Open-Weight Model Tuning",
      "Structured Prompt Engineering & Production RAG",
    ],
    techFocus: ["CUA / Computer-Using", "Local LLMs / Vision", "Fine-Tuning", "Python", "Inference Queues"],
    deliverables: [
      "Agentes Autônomos de Navegação e Operação",
      "Harness de Teste e Benchmark para IA",
      "Pipelines de Inferência com Filas Inteligentes",
    ],
    deliverablesEn: [
      "Autonomous Navigation & Operator Agents",
      "AI Test Harness & Benchmark Suites",
      "Inference Pipelines with Smart Queues",
    ],
  },
  {
    id: "data-mining-ocr-tools",
    number: "04",
    title: "Mineração de Dados, OCR & Ferramentas",
    titleEn: "Data Mining, OCR & Browser Tools",
    subtitle: "Extração inteligente, processamento de PDFs/CSVs e extensões customizadas.",
    subtitleEn: "Intelligent document extraction, PDF/CSV pipelines, and custom browser extensions.",
    description: "Criação de pipelines avançados de OCR para digitalização e estruturação de documentos (PDFs, imagens, CSVs), web scrapers resilientes a bloqueios e desenvolvimento de ferramentas corporativas (Desktop, Web e Extensões para Chrome).",
    descriptionEn: "Building robust OCR pipelines for parsing and structuring complex documents (PDFs, invoices, CSVs), resilient web scrapers, and custom internal tools (Desktop, Web, and Chrome Extensions).",
    capabilities: [
      "Pipelines de OCR para Extração Estruturada de PDFs e Imagens",
      "Mineração, Sanitização e Normalização Massiva de Dados",
      "Desenvolvimento de Extensões para Chrome Corporativas",
      "Web Crawlers Resilientes e Automações com Playwright",
    ],
    capabilitiesEn: [
      "OCR Pipelines for Structured PDF & Image Parsing",
      "Large-Scale Data Mining, Cleaning & ETL Routines",
      "Enterprise Chrome Extension Development",
      "Resilient Web Crawlers & Playwright Automations",
    ],
    techFocus: ["OCR Engines", "Python", "Chrome Extensions", "Playwright", "Pandas / ETL"],
    deliverables: [
      "Sistemas de Extração de Documentos e Faturas",
      "Extensões de Produtividade para Chrome",
      "Robôs de Coleta e Auditoria de Dados",
    ],
    deliverablesEn: [
      "Document & Invoice Extraction Systems",
      "Chrome Productivity Extensions",
      "Data Scraping & Audit Robots",
    ],
  },
  {
    id: "cloud-devops-linux",
    number: "05",
    title: "Cloud, DevOps & Infraestrutura Linux",
    titleEn: "Cloud, DevOps & Linux Infrastructure",
    subtitle: "Contêineres, orquestração em nuvem, ambientes Linux e Home Servers.",
    subtitleEn: "Containers, multi-cloud orchestration, Linux environments, and self-hosted Home Servers.",
    description: "Implementação de infraestruturas na nuvem (Cloudflare, AWS, Google Cloud, Oracle Cloud, Vercel) com Docker e Kubernetes. Ampla experiência prática em distribuições Linux (Ubuntu, Debian, Mint, WSL) e entusiasta de NAS e Home Servers para self-hosting.",
    descriptionEn: "Deploying resilient cloud infrastructures (Cloudflare, AWS, Google Cloud, Oracle Cloud, Vercel) with Docker and Kubernetes. Deep practical experience in Linux distributions (Ubuntu, Debian, WSL) and self-hosted Home Servers / NAS.",
    capabilities: [
      "Containerização com Docker e Orquestração com Kubernetes",
      "Deploy e Edge Compute em Cloudflare, AWS e Oracle Cloud",
      "Administração de Servidores Linux (Debian, Ubuntu, WSL)",
      "Arquitetura de Home Servers, NAS e Self-Hosting para IA",
    ],
    capabilitiesEn: [
      "Docker Containerization & Kubernetes Orchestration",
      "Deployments & Edge Compute on Cloudflare, AWS & Oracle Cloud",
      "Linux Server Administration (Debian, Ubuntu, Mint, WSL)",
      "Home Servers, NAS & Self-Hosting for Local AI",
    ],
    techFocus: ["Docker", "Kubernetes", "Cloudflare", "AWS", "Oracle Cloud", "Linux / Debian", "NAS / Home Server"],
    deliverables: [
      "Infraestruturas em Nuvem Prontas para Produção",
      "Pipelines de CI/CD e Docker Compose",
      "Ambientes de Self-Hosting e Inferência Local",
    ],
    deliverablesEn: [
      "Production-Ready Cloud Infrastructure",
      "CI/CD Pipelines & Docker Compose Stacks",
      "Self-Hosting & Local Inference Rigs",
    ],
  },
  {
    id: "next-gen-rust-go",
    number: "06",
    title: "Sistemas de Próxima Geração (Rust & Go)",
    titleEn: "Next-Gen Systems (Rust & Go)",
    subtitle: "Explorando linguagens de alta concorrência e eficiência extrema de memória.",
    subtitleEn: "Exploring high-concurrency languages and extreme memory efficiency.",
    description: "Estudo ativo e aplicação progressiva de Rust e Golang para componentes de infraestrutura, micro-serviços de alta vazão e rotinas com uso intensivo de CPU que demandam segurança de memória e concorrência nativa.",
    descriptionEn: "Active learning and progressive adoption of Rust and Golang for infrastructure components, high-throughput microservices, and CPU-intensive routines requiring fearless concurrency and zero-cost memory safety.",
    capabilities: [
      "Concorrência Nativa e Goroutines em Go",
      "Memory Safety sem Garbage Collector com Rust",
      "Microsserviços de Alta Eficiência",
      "Compilação de Binários Estáticos Otimizados",
    ],
    capabilitiesEn: [
      "Native Concurrency & Goroutines in Go",
      "Memory Safety without Garbage Collection in Rust",
      "High-Efficiency Microservices",
      "Static Binary Compilation & Optimization",
    ],
    techFocus: ["Rust", "Go (Golang)", "High Concurrency", "Memory Safety"],
    deliverables: [
      "Microsserviços de Alta Concorrência",
      "Utilitários CLI de Alto Desempenho",
    ],
    deliverablesEn: [
      "High-Concurrency Microservices",
      "High-Performance CLI Utilities",
    ],
  },
];
