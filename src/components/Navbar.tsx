import React, { useState, useEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollToTarget } from "../hooks/useLenis";
import { profileData } from "../data/profile";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";
import { ArrowUpRight, Menu, X, Globe } from "lucide-react";

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const { language, setLanguage } = useLanguage();
  const t = translations[language].nav;

  useEffect(() => {
    // 120Hz Hardware-Accelerated Progress Bar via ScrollTrigger
    const trigger = ScrollTrigger.create({
      start: "top top",
      end: "max",
      onUpdate: (self) => {
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${self.progress})`;
        }
        setScrolled(self.scroll() > 50);
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  const navItems = [
    { label: t.journey, href: "#journey", num: "01" },
    { label: t.whatIBuild, href: "#what-i-build", num: "02" },
    { label: t.projects, href: "#projects", num: "03" },
    { label: t.tech, href: "#technologies", num: "04" },
    { label: t.contact, href: "#contact", num: "05" },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    scrollToTarget(href);
  };

  return (
    <>
      {/* Real-Time 120Hz GPU-Accelerated Top Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[2.5px] z-50 bg-white/[0.04] pointer-events-none">
        <div
          ref={progressBarRef}
          className="h-full bg-gradient-to-r from-accent via-amber-400 to-accent origin-left shadow-[0_0_10px_rgba(245,158,11,0.8)] will-change-transform"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-[#090a0f]/90 backdrop-blur-md border-b border-white/[0.06] py-3.5 shadow-2xl"
            : "bg-transparent py-5 sm:py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 flex items-center justify-between">
          {/* Logo / Monogram */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, "#hero")}
            className="group flex items-center gap-3 text-sm font-mono tracking-wider focus:outline-none"
          >
            <span className="w-8 h-8 rounded-sm bg-white/[0.05] border border-white/10 flex items-center justify-center font-bold text-white group-hover:border-accent group-hover:text-accent transition-colors">
              GF
            </span>
            <div className="hidden sm:flex flex-col">
              <span className="text-white font-medium text-xs tracking-widest uppercase">
                {profileData.name}
              </span>
              <span className="text-[10px] text-slate-400 font-mono">
                FullStack Developer
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2 bg-white/[0.03] border border-white/[0.08] px-3 py-1.5 rounded-full backdrop-blur-md">
            {navItems.map((item) => (
              <a
                key={item.num}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="px-3 py-1 text-xs font-mono text-slate-300 hover:text-white hover:bg-white/[0.06] rounded-full transition-all flex items-center gap-1.5"
              >
                <span className="text-[10px] text-accent/80">{item.num}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          {/* Language Switcher & CTA Action */}
          <div className="flex items-center gap-3">
            {/* Evident Language Switcher Toggle */}
            <div className="flex items-center bg-[#0e1017] border border-white/15 p-1 rounded-full shadow-lg">
              <div className="flex items-center pl-2 pr-1 text-slate-400">
                <Globe className="w-3.5 h-3.5 text-accent" />
              </div>
              <button
                type="button"
                onClick={() => setLanguage("pt")}
                className={`px-2.5 py-1 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                  language === "pt"
                    ? "bg-accent text-black shadow-[0_0_12px_rgba(245,158,11,0.5)]"
                    : "text-slate-400 hover:text-white"
                }`}
                title="Português (Brasil)"
              >
                PT
              </button>
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`px-2.5 py-1 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                  language === "en"
                    ? "bg-accent text-black shadow-[0_0_12px_rgba(245,158,11,0.5)]"
                    : "text-slate-400 hover:text-white"
                }`}
                title="English"
              >
                EN
              </button>
            </div>

            {/* Desktop CTA */}
            <div className="hidden sm:flex items-center gap-3">
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, "#contact")}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm bg-white/10 hover:bg-white/20 text-white font-mono text-xs border border-white/10 transition-all group"
              >
                <span>{t.talkToMe}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Abrir menu"
              className="md:hidden p-2 rounded-sm bg-white/[0.05] border border-white/10 text-slate-300 hover:text-white cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0d0e14] border-b border-white/[0.08] px-6 py-6 space-y-4 shadow-2xl">
            {/* Mobile Language Switcher */}
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
              <span className="font-mono text-xs text-slate-400 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-accent" />
                IDIOMA / LANGUAGE:
              </span>
              <div className="flex items-center bg-[#090a0f] border border-white/15 p-0.5 rounded-full">
                <button
                  type="button"
                  onClick={() => setLanguage("pt")}
                  className={`px-3 py-1 rounded-full text-xs font-mono font-bold transition-all ${
                    language === "pt"
                      ? "bg-accent text-black"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  PT-BR
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage("en")}
                  className={`px-3 py-1 rounded-full text-xs font-mono font-bold transition-all ${
                    language === "en"
                      ? "bg-accent text-black"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  EN
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {navItems.map((item) => (
                <a
                  key={item.num}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="flex items-center justify-between p-2.5 rounded-sm text-sm font-mono text-slate-200 hover:bg-white/[0.06] hover:text-accent transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-slate-500">{item.num}</span>
                </a>
              ))}
            </div>

            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="w-full flex items-center justify-center gap-2 py-3 bg-accent text-black font-mono text-xs font-bold rounded-sm mt-4"
            >
              <span>{t.letsTalk}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        )}
      </header>
    </>
  );
};
