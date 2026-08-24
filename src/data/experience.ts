export interface ExperienceItem {
  id: string;
  period: string;
  startMonthYear: string;
  endMonthYear: string;
  role: string;
  company: string;
  location: string;
  companySubtitle?: string;
  badge?: string;
  isCurrent?: boolean;
  description: string;
  highlights: string[];
  skills: string[];
}

export const experiencesData: ExperienceItem[] = [
  {
    id: "ethercity-fullstack-3",
    period: "Set/2025 → Presente",
    startMonthYear: "Set 2025",
    endMonthYear: "Atual",
    role: "Desenvolvedor Full-Stack III",
    company: "EtherCity",
    location: "São Paulo, Brasil (Remoto)",
    badge: "Posição Atual",
    isCurrent: true,
    description: "Liderança técnica no desenvolvimento de serviços de larga escala, automação avançada com IA (CUA - Computer-Using Agents com modelos locais), construção de harness de execução, orquestração de filas e otimização intensiva de código em Python e TypeScript.",
    highlights: [
      "Arquitetura e engenharia de APIs e serviços escaláveis com FastAPI, Flask e TypeScript.",
      "Implementação de processos de automação com CUA utilizando modelos locais e construção de harness.",
      "Gerenciamento de filas de tarefas, microsserviços, cache distribuído com Redis e consultas indexadas no Elasticsearch.",
      "Otimização contínua de performance e consumo de recursos em escala de produção.",
    ],
    skills: ["Python", "TypeScript", "CUA / IA Local", "FastAPI", "Redis", "Elasticsearch", "PostgreSQL", "Docker", "Filas Assíncronas"],
  },
  {
    id: "ethercity-fullstack-2",
    period: "Jan/2025 → Ago/2025",
    startMonthYear: "Jan 2025",
    endMonthYear: "Ago 2025",
    role: "Desenvolvedor Full-Stack II",
    company: "EtherCity",
    location: "São Paulo, Brasil",
    description: "Desenvolvimento fullstack com foco em Python e JavaScript/TypeScript, atuando com Flask, PostgreSQL, Elasticsearch e MongoDB para criar aplicações web robustas e serviços com alta disponibilidade.",
    highlights: [
      "Desenvolvimento de pipelines de OCR e mineração massiva de dados (PDFs, CSVs) com rotinas de limpeza e normalização.",
      "Criação de ferramentas de backoffice, web scrapers resilientes e sistemas internos de alta produtividade.",
      "Integração e indexação em Elasticsearch para busca de texto completo ultrarrápida.",
    ],
    skills: ["Python", "Flask", "PostgreSQL", "Elasticsearch", "MongoDB", "OCR / PDF", "Web Scraping", "JavaScript"],
  },
  {
    id: "ethercity-intern",
    period: "Dez/2023 → Jan/2025",
    startMonthYear: "Dez 2023",
    endMonthYear: "Jan 2025",
    role: "Estagiário de Desenvolvimento",
    company: "EtherCity",
    location: "São Paulo, Brasil",
    companySubtitle: "Departamento de Internal Solutions",
    description: "Atuação no departamento de Internal Solutions, desenvolvendo ferramentas, extensões e soluções para destravar gargalos operacionais e otimizar processos de toda a empresa.",
    highlights: [
      "Desenvolvimento de ferramentas de uso interno (Web, Desktop e Extensões Chrome).",
      "Análise e estruturação de dados para tomadas de decisão técnicas.",
      "Promoção consecutiva na carreira com base em consistência de entregas e domínio de stack.",
    ],
    skills: ["Python", "JavaScript", "Chrome Extensions", "Internal Tools", "SQL", "Análise de Dados"],
  },
  {
    id: "branet-tecnico",
    period: "Out/2021 → Dez/2023",
    startMonthYear: "Out 2021",
    endMonthYear: "Dez 2023",
    role: "Técnico de TI",
    company: "Branet Gestão de Logística em Saúde",
    location: "Juiz de Fora, MG",
    companySubtitle: "Logística em Saúde (Missão Crítica)",
    description: "Mais de 2 anos de atuação na gestão de infraestrutura de TI em ambiente hospitalar/saúde, desenvolvendo os primeiros scripts de automação em Python e sustentando sistemas críticos.",
    highlights: [
      "Desenvolvimento de scripts em Python para automação de relatórios, extração e atualização de dados.",
      "Manutenção e infraestrutura de redes, suporte Help Desk e atendimento presencial e remoto.",
      "Suporte e homologação no sistema web da empresa desenvolvido em Java.",
      "Gestão de impressoras térmicas industriais Zebra, impressoras a laser e equipamentos hospitalares.",
    ],
    skills: ["Python Scripts", "Infraestrutura & Redes", "Sistemas Hospitalares", "Linux / Windows", "Troubleshooting"],
  },
  {
    id: "atendemicro",
    period: "Jan/2021 → Out/2021",
    startMonthYear: "Jan 2021",
    endMonthYear: "Out 2021",
    role: "Assistente Administrativo & TI",
    company: "AtendeMicro",
    location: "São João Nepomuceno, MG",
    description: "Atendimento técnico a clientes, manutenção e reparo de computadores e equipamentos eletrônicos, e apoio em rotinas operacionais.",
    highlights: [
      "Manutenção, reparo, limpeza e atualização de computadores e hardwares.",
      "Atendimento presencial e remoto focado em resolução rápida de problemas.",
    ],
    skills: ["Hardware & TI", "Suporte ao Cliente", "Manutenção de Sistemas"],
  },
];
