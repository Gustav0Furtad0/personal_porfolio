import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeader } from "../components/ui/SectionHeader";
import {
  Layers,
  Zap,
  Bot,
  Database,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export const IntroSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Scrub reveal on statement text
      if (textRef.current) {
        const words = textRef.current.querySelectorAll(".reveal-word");
        gsap.fromTo(
          words,
          {
            color: "#64748b",
          },
          {
            color: "#f8fafc",
            stagger: 0.05,
            scrollTrigger: {
              trigger: textRef.current,
              start: "top 85%",
              end: "bottom 55%",
              scrub: 0.5,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const statement =
    "Sou especialista em performance, gerenciamento de APIs e bancos de dados. Atuo na concepção de serviços escaláveis com Python e TypeScript, caching multicamadas com Redis, busca em larga escala no Elasticsearch e orquestração de agentes autônomos de IA (CUA) com modelos locais. Apaixonado por matemática, infraestrutura Linux e engenharia de software de alta precisão.";

  const words = statement.split(" ");

  const pillars = [
    {
      icon: Zap,
      num: "01",
      title: "APIs & Performance",
      desc: "Desenvolvimento de serviços de alta vazão com FastAPI, Flask, Django e Node.js com latência sub-50ms.",
    },
    {
      icon: Database,
      num: "02",
      title: "Dados Massivos & Cache",
      desc: "Estratégias avançadas de caching com Redis, busca fulltext no Elasticsearch e modelagem em PostgreSQL e MongoDB.",
    },
    {
      icon: Bot,
      num: "03",
      title: "IA Aplicada & CUA",
      desc: "Automação com Computer-Using Agents, fine-tuning, modelos locais de visão/linguagem e harness de execução.",
    },
    {
      icon: Layers,
      num: "04",
      title: "Cloud, Linux & DevOps",
      desc: "Deploy em multi-cloud (Cloudflare, AWS, Oracle), Docker, Kubernetes, Linux (Debian/Ubuntu) e Home Servers/NAS.",
    },
  ];

  return (
    <section
      id="intro"
      ref={containerRef}
      className="relative py-28 sm:py-36 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto border-b border-white/[0.06]"
    >
      <SectionHeader
        index="01"
        tagline="Filosofia & Especialização"
        title="Engenharia de Sistemas, Alta Performance e Inteligência Artificial."
      />

      {/* Narrative High-Impact Statement */}
      <div className="my-12 sm:my-16 max-w-5xl">
        <p
          ref={textRef}
          className="text-2xl sm:text-3xl md:text-4xl font-sans font-light leading-relaxed tracking-tight text-slate-200"
        >
          {words.map((word, i) => (
            <span key={i} className="reveal-word inline-block mr-[0.3em] transition-colors">
              {word}
            </span>
          ))}
        </p>
      </div>

      {/* Architectural Pillars */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-16 sm:mt-20 pt-10 border-t border-white/[0.08]">
        {pillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.num}
              className="group p-6 rounded-sm bg-white/[0.02] hover:bg-white/[0.04] border border-white/[0.06] hover:border-accent/30 transition-all duration-300 relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs text-accent">{pillar.num}</span>
                <Icon className="w-5 h-5 text-slate-400 group-hover:text-accent transition-colors" />
              </div>
              <h3 className="text-lg font-display font-semibold text-white mb-2">
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 font-sans leading-relaxed">
                {pillar.desc}
              </p>
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </div>
          );
        })}
      </div>
    </section>
  );
};
