"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import { coreSections, audienceSections, type Audience } from "@/lib/content";

export default function Nav({ audience }: { audience: Audience }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const allSections = [...coreSections, ...audienceSections[audience]];
  const audiences: Audience[] = ["investor", "partner", "recruit"];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(255,255,255,0.97)" : "rgba(255,255,255,0.92)",
        backdropFilter: "blur(12px)",
        boxShadow: scrolled ? "0 1px 16px rgba(4,52,44,0.08)" : "none",
        borderBottom: scrolled ? "1px solid #E1F5EE" : "1px solid transparent",
      }}
    >
      <div className="max-w-6xl mx-auto px-5 h-[68px] flex items-center justify-between gap-4">
        {/* Logo */}
        <a href={`/${audience}`} className="shrink-0">
          <Logo size="sm" />
        </a>

        {/* Audience switcher */}
        <div
          className="hidden md:flex items-center rounded-xl overflow-hidden gap-px shrink-0"
          style={{ background: "#E1F5EE" }}
        >
          {audiences.map((a) => (
            <button
              key={a}
              onClick={() => router.push(`/${a}`)}
              className="px-4 py-1.5 text-xs font-semibold uppercase tracking-widest transition-all duration-200 cursor-pointer"
              style={{
                background: audience === a ? "#04342C" : "transparent",
                color: audience === a ? "#fff" : "#0F6E56",
                letterSpacing: "0.1em",
              }}
            >
              {a}
            </button>
          ))}
        </div>

        {/* Section links — desktop */}
        <div className="hidden lg:flex items-center gap-1 overflow-x-auto flex-1 justify-center">
          {allSections.slice(0, 8).map((s) => (
            <button
              key={s.id}
              onClick={() => scrollTo(s.id)}
              className="px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors duration-200 cursor-pointer"
              style={{ color: "#555" }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "#04342C")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = "#555")
              }
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Hamburger */}
        <button
          className="lg:hidden p-2 rounded-lg cursor-pointer"
          onClick={() => setOpen(!open)}
          style={{ color: "#04342C" }}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="lg:hidden px-5 pb-5 pt-2 flex flex-col gap-1"
          style={{ background: "rgba(255,255,255,0.98)" }}
        >
          {/* Mobile audience switcher */}
          <div className="flex gap-2 mb-3">
            {audiences.map((a) => (
              <button
                key={a}
                onClick={() => { router.push(`/${a}`); setOpen(false); }}
                className="flex-1 py-2 rounded-lg text-xs font-semibold uppercase tracking-widest cursor-pointer"
                style={{
                  background: audience === a ? "#04342C" : "#E1F5EE",
                  color: audience === a ? "#fff" : "#0F6E56",
                }}
              >
                {a}
              </button>
            ))}
          </div>
          {allSections.map((s) => (
            <button
              key={s.id}
              onClick={() => scrollTo(s.id)}
              className="text-left py-2.5 px-3 rounded-lg text-sm font-medium cursor-pointer"
              style={{ color: "#1a1a1a" }}
            >
              {s.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
