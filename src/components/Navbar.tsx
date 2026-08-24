import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollToTarget } from "../hooks/useLenis";
import { profileData } from "../data/profile";
import { ArrowUpRight, Menu, X } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);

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
    { label: "Jornada", href: "#journey", num: "01" },
    { label: "Especialidades", href: "#what-i-build", num: "02" },
    { label: "Projetos", href: "#projects", num: "03" },
    { label: "Tecnologias", href: "#technologies", num: "04" },
    { label: "Contato", href: "#contact", num: "05" },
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
            ? "bg-[#090a0f]/85 backdrop-blur-md border-b border-white/[0.06] py-3.5 shadow-2xl"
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

          {/* Status & CTA */}
          <div className="hidden sm:flex items-center gap-4">
            <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="hidden lg:inline">{profileData.status}</span>
            </div>

            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm bg-white/10 hover:bg-white/20 text-white font-mono text-xs border border-white/10 transition-all group"
            >
              <span>Fale Comigo</span>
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

        {/* Mobile dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0d0e14] border-b border-white/[0.08] px-6 py-6 space-y-4 shadow-2xl">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400 pb-3 border-b border-white/[0.06]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>{profileData.status}</span>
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
              <span>Vamos Conversar</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        )}
      </header>
    </>
  );
};
