import React, { useEffect, useRef } from "react";

export const MouseGlowOverlay: React.FC = () => {
  const glowRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only enable on desktop pointer devices
    if (typeof window === "undefined" || window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    let animationFrameId: number;
    let targetX = -1000;
    let targetY = -1000;
    let currentX = -1000;
    let currentY = -1000;
    let dotX = -1000;
    let dotY = -1000;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      // Check if hovering over clickable element
      const target = e.target as HTMLElement | null;
      if (target && cursorRef.current) {
        const isClickable = Boolean(
          target.closest("button, a, input, textarea, [role='button'], .cursor-pointer, .interactive-hover")
        );
        if (isClickable) {
          cursorRef.current.classList.add("cursor-hover-active");
        } else {
          cursorRef.current.classList.remove("cursor-hover-active");
        }
      }
    };

    const handleMouseLeave = () => {
      targetX = -1000;
      targetY = -1000;
    };

    const updateLoop = () => {
      // Fluid lerp for glow flare
      currentX += (targetX - currentX) * 0.15;
      currentY += (targetY - currentY) * 0.15;

      // Ultra-crisp fast lerp for cursor follower
      dotX += (targetX - dotX) * 0.45;
      dotY += (targetY - dotY) * 0.45;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%)`;
      }

      animationFrameId = requestAnimationFrame(updateLoop);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    animationFrameId = requestAnimationFrame(updateLoop);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      {/* Volumetric Mouse Glow Flare (Zero React State / Hardware Accelerated) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
      >
        <div
          ref={glowRef}
          className="absolute w-[600px] h-[600px] rounded-full opacity-60 mix-blend-screen blur-[120px] will-change-transform"
          style={{
            transform: "translate3d(-1000px, -1000px, 0) translate(-50%, -50%)",
            background: "radial-gradient(circle, rgba(245, 158, 11, 0.16) 0%, rgba(56, 189, 248, 0.06) 45%, transparent 70%)",
          }}
        />
      </div>

      {/* Reactive Cursor Follower (Zero React State / 120Hz Fast GPU Transform) */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 w-7 h-7 rounded-full border border-white/40 bg-transparent will-change-transform transition-colors duration-150"
        style={{
          transform: "translate3d(-1000px, -1000px, 0) translate(-50%, -50%)",
        }}
      />
    </>
  );
};
