export interface SocialLink {
  label: string;
  url: string;
  icon: 'github' | 'linkedin' | 'mail' | 'file-text';
  highlight?: boolean;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  details?: string;
}

export interface AwardItem {
  title: string;
  issuer: string;
  year?: string;
  description: string;
}

export interface ProfileData {
  name: string;
  fullName: string;
  role: string;
  experienceYears: string;
  status: string;
  location: string;
  timezone: string;
  email: string;
  phone: string;
  githubUrl: string;
  linkedinUrl: string;
  bioShort: string;
  bioStatement: string;
  specializations: string[];
  education: EducationItem[];
  awards: AwardItem[];
  socials: SocialLink[];
}

export const profileData: ProfileData = {
  name: "Gustavo Furtado",
  fullName: "Gustavo de Jesus Furtado",
  role: "FullStack Engineer & Performance Specialist",
  experienceYears: "3+ Anos de Experiência",
  status: "Disponível para novos desafios e projetos",
  location: "Juiz de Fora, MG · São Paulo, SP (Remoto/Híbrido)",
  timezone: "UTC-3 (Brasília)",
  email: "contato@gustavofurtado.dev",
  phone: "+55 32 99999-4279",
  githubUrl: "https://github.com/Gustav0furtad0",
  linkedinUrl: "https://www.linkedin.com/in/gustavo-furtado02",
  bioShort: "Especialista em desenvolvimento de serviços escaláveis, APIs de larga escala, alta performance, bancos de dados, automações com IA (CUA) e arquiteturas em nuvem.",
  bioStatement: "Combino sólida base em matemática e computação com experiência prática em microsserviços, cache distribuído (Redis/Elasticsearch), IA com modelos locais, pipelines de OCR e orquestração em nuvem.",
  specializations: [
    "APIs de Alta Performance & Larga Escala (Python / TS)",
    "Bancos de Dados & Caching (Postgres, Redis, Elasticsearch)",
    "Automação Inteligente com IA & CUA (Computer-Using Agents)",
    "Engenharia de Nuvem, DevOps & Linux (Docker, K8s, Cloudflare, AWS)",
    "Explorando Rust & Go para sistemas de extrema concorrência",
  ],
  education: [
    {
      degree: "Bacharelado em Sistemas de Informação",
      institution: "Universidade Federal de Juiz de Fora (UFJF)",
      period: "Out/2021 — Out/2025",
      details: "Formação superior sólida em algoritmos, arquitetura de computadores, banco de dados e engenharia de software.",
    },
    {
      degree: "Curso Técnico Integrado em Tecnologia da Informação",
      institution: "Centro Integrado SESI/SENAI Robson Braga de Andrade",
      period: "2018 — 2019",
      details: "Formação técnica em redes, desenvolvimento de software e infraestrutura de TI.",
    },
    {
      degree: "Programa de Iniciação Científica (PIC) em Matemática",
      institution: "OBMEP / CNPq",
      period: "2016",
      details: "Aprofundamento em raciocínio lógico-matemático e resolução de problemas complexos.",
    },
  ],
  awards: [
    {
      title: "2x Medalhista de Bronze na OBMEP",
      issuer: "Olimpíada Brasileira de Matemática das Escolas Públicas",
      description: "Dupla premiação nacional reconhecendo raciocínio analítico, lógica e dedicação acadêmica.",
    },
    {
      title: "Celebridade Educacional",
      issuer: "Reconhecimento Acadêmico Regional",
      description: "Homenagem pelo destaque em olimpíadas do conhecimento e desempenho científico.",
    },
  ],
  socials: [
    {
      label: "GitHub",
      url: "https://github.com/Gustav0furtad0",
      icon: "github",
    },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/gustavo-furtado02",
      icon: "linkedin",
    },
    {
      label: "E-mail Direto",
      url: "mailto:contato@gustavofurtado.dev",
      icon: "mail",
      highlight: true,
    },
    {
      label: "Currículo (PDF)",
      url: "#",
      icon: "file-text",
    },
  ],
};
