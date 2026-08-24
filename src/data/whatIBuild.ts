export interface WhatIBuildItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  capabilities: string[];
  techFocus: string[];
  deliverables: string[];
}

export const whatIBuildData: WhatIBuildItem[] = [
  {
    id: "scalable-apis-backends",
    number: "01",
    title: "APIs de Larga Escala & Microsserviços",
    subtitle: "Serviços em Python e TS projetados para alta concorrência, baixa sobrecarga e resiliência.",
    description: "Arquitetura e desenvolvimento de APIs RESTful e microsserviços utilizando FastAPI, Flask, Django e Node.js/Express. Foco em arquitetura limpa, segurança, autenticação robusta, desacoplamento e tipagem estrita de ponta a ponta.",
    capabilities: [
      "Design de APIs RESTful de Alta Vazão e Endpoints Assíncronos",
      "Arquitetura de Microsserviços e Monólitos Modulares",
      "Validação Estrita de Schemas e Contratos Tipados",
      "Otimização de I/O Assíncrono e Processamento em Background",
    ],
    techFocus: ["Python", "FastAPI", "Flask", "Django", "TypeScript", "Node.js"],
    deliverables: [
      "APIs Corporativas de Alta Escala",
      "Gateways de Integração e Microsserviços",
      "Backends para Aplicações Críticas",
    ],
  },
  {
    id: "performance-caching-queues",
    number: "02",
    title: "Performance, Cache & Gestão de Filas",
    subtitle: "Otimização de dados massivos, caching multicamadas e mensageria assíncrona.",
    description: "Especialista em destravar gargalos de banco de dados e sistemas através de caching inteligente em Redis, busca de texto completo no Elasticsearch e gerenciamento de filas de tarefas assíncronas para processamento concorrente.",
    capabilities: [
      "Caching Distribuído Multicamadas com Redis",
      "Indexação e Busca em Texto Completo com Elasticsearch",
      "Gerenciamento de Filas e Workers em Background",
      "Otimização de Consultas SQL e Modelagem de Dados",
    ],
    techFocus: ["Redis", "Elasticsearch", "PostgreSQL", "MongoDB", "MySQL", "SQLite"],
    deliverables: [
      "Arquiteturas de Caching em Memória",
      "Engines de Busca e Indexação Elasticsearch",
      "Pipelines de Filas e Workers Assíncronos",
    ],
  },
  {
    id: "ai-cua-local-models",
    number: "03",
    title: "IA Aplicada, CUA & Modelos Locais",
    subtitle: "Automação autônoma com Computer-Using Agents e engenharia de IA prática.",
    description: "Desenvolvimento e orquestração de processos de automação com CUA (Computer-Using Agent) utilizando modelos locais de visão e linguagem, construção de harness de execução confiável, fine-tuning de modelos e gerenciamento de filas de inferência.",
    capabilities: [
      "Automação de Tarefas com CUA (Computer-Using Agents)",
      "Construção de Test Harness e Ambientes de Execução de IA",
      "Fine-tuning e Otimização de Modelos Locais / Open-Weight",
      "Engenharia de Prompts Estruturados e RAG em Produção",
    ],
    techFocus: ["CUA / Computer-Using", "Local LLMs / Vision", "Fine-Tuning", "Python", "Inference Queues"],
    deliverables: [
      "Agentes Autônomos de Navegação e Operação",
      "Harness de Teste e Benchmark para IA",
      "Pipelines de Inferência com Filas Inteligentes",
    ],
  },
  {
    id: "data-mining-ocr-tools",
    number: "04",
    title: "Mineração de Dados, OCR & Ferramentas",
    subtitle: "Extração inteligente, processamento de PDFs/CSVs e extensões customizadas.",
    description: "Criação de pipelines avançados de OCR para digitalização e estruturação de documentos (PDFs, imagens, CSVs), web scrapers resilientes a bloqueios e desenvolvimento de ferramentas corporativas (Desktop, Web e Extensões para Chrome).",
    capabilities: [
      "Pipelines de OCR para Extração Estruturada de PDFs e Imagens",
      "Mineração, Sanitização e Normalização Massiva de Dados",
      "Desenvolvimento de Extensões para Chrome Corporativas",
      "Web Crawlers Resilientes e Automações com Playwright",
    ],
    techFocus: ["OCR Engines", "Python", "Chrome Extensions", "Playwright", "Pandas / ETL"],
    deliverables: [
      "Sistemas de Extração de Documentos e Faturas",
      "Extensões de Produtividade para Chrome",
      "Robôs de Coleta e Auditoria de Dados",
    ],
  },
  {
    id: "cloud-devops-linux",
    number: "05",
    title: "Cloud, DevOps & Infraestrutura Linux",
    subtitle: "Contêineres, orquestração em nuvem, ambientes Linux e Home Servers.",
    description: "Implementação de infraestruturas na nuvem (Cloudflare, AWS, Google Cloud, Oracle Cloud, Vercel) com Docker e Kubernetes. Ampla experiência prática em distribuições Linux (Ubuntu, Debian, Mint, WSL) e entusiasta de NAS e Home Servers para self-hosting.",
    capabilities: [
      "Containerização com Docker e Orquestração com Kubernetes",
      "Deploy e Edge Compute em Cloudflare, AWS e Oracle Cloud",
      "Administração de Servidores Linux (Debian, Ubuntu, WSL)",
      "Arquitetura de Home Servers, NAS e Self-Hosting para IA",
    ],
    techFocus: ["Docker", "Kubernetes", "Cloudflare", "AWS", "Oracle Cloud", "Linux / Debian", "NAS / Home Server"],
    deliverables: [
      "Infraestruturas em Nuvem Prontas para Produção",
      "Pipelines de CI/CD e Docker Compose",
      "Ambientes de Self-Hosting e Inferência Local",
    ],
  },
  {
    id: "next-gen-rust-go",
    number: "06",
    title: "Sistemas de Próxima Geração (Rust & Go)",
    subtitle: "Explorando linguagens de alta concorrência e eficiência extrema de memória.",
    description: "Estudo ativo e aplicação progressiva de Rust e Golang para componentes de infraestrutura, micro-serviços de alta vazão e rotinas com uso intensivo de CPU que demandam segurança de memória e concorrência nativa.",
    capabilities: [
      "Concorrência Nativa e Goroutines em Go",
      "Memory Safety sem Garbage Collector com Rust",
      "Microsserviços de Alta Eficiência",
      "Compilação de Binários Estáticos Otimizados",
    ],
    techFocus: ["Rust", "Go (Golang)", "High Concurrency", "Memory Safety"],
    deliverables: [
      "Microsserviços de Alta Concorrência",
      "Utilitários CLI de Alto Desempenho",
    ],
  },
];
