"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import SunMark from "@/components/sun-mark";

const sections = [
  { id: "Discover", label: "Discover", navKey: "discover" },
  { id: "what-we-do", label: "What we do", navKey: "discover" },
  { id: "principles", label: "Our Principles", navKey: "principles" },
  { id: "contribute", label: "Contribute", navKey: "contribute" },
  { id: "registration-overview", label: "Join us", navKey: "join" },
  { id: "community-feedback", label: "Contact us", navKey: "contact" },
] as const;

const navItems = [
  { key: "discover", label: "Discover", href: "/#Discover" },
  { key: "principles", label: "Our Principles", href: "/#principles" },
  { key: "contribute", label: "Contribute", href: "/#contribute" },
  { key: "join", label: "Join us", href: "/#registration-overview" },
  { key: "contact", label: "Contact us", href: "/#community-feedback" },
] as const;

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection(null);
      setProgress(0);
      document
        .querySelectorAll(".is-current-section")
        .forEach((element) => element.classList.remove("is-current-section"));
      return;
    }

    let frame = 0;
    let lastActiveId: string | null = null;

    const updateScrollFeedback = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const activationPoint = window.innerHeight * 0.28;
        let currentSection: (typeof sections)[number] | undefined;

        for (const section of sections) {
          const element = document.getElementById(section.id);
          if (element && element.getBoundingClientRect().top <= activationPoint) {
            currentSection = section;
          }
        }

        const nextActiveId = currentSection?.id ?? null;
        if (nextActiveId !== lastActiveId) {
          lastActiveId = nextActiveId;
          setActiveSection(nextActiveId);
          document
            .querySelectorAll(".is-current-section")
            .forEach((element) =>
              element.classList.remove("is-current-section"),
            );
          if (nextActiveId) {
            document
              .getElementById(nextActiveId)
              ?.classList.add("is-current-section");
          }
        }

        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;
        const nextProgress =
          maxScroll > 0 ? Math.min(1, window.scrollY / maxScroll) : 0;
        setProgress(Math.round(nextProgress * 100) / 100);
      });
    };

    updateScrollFeedback();
    window.addEventListener("scroll", updateScrollFeedback, { passive: true });
    window.addEventListener("resize", updateScrollFeedback);
    window.addEventListener("hashchange", updateScrollFeedback);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateScrollFeedback);
      window.removeEventListener("resize", updateScrollFeedback);
      window.removeEventListener("hashchange", updateScrollFeedback);
    };
  }, [pathname]);

  const activeSectionInfo = sections.find(
    (section) => section.id === activeSection,
  );
  const activeNavKey = activeSectionInfo?.navKey;

  return (
    <header className="site-header">
      <div aria-hidden="true" className="reading-progress">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
      <Link aria-label="I am sourashtrian home" className="brand" href="/">
        <SunMark className="brand-sun" />
        <span className="brand-copy">
          <span className="brand-name">I am sourashtrian</span>
          <span className="brand-subtitle">Protect, Develop, Strengthen</span>
        </span>
      </Link>
      <span aria-live="polite" className="current-section-label">
        You&apos;re viewing: {activeSectionInfo?.label ?? "Scroll to explore"}
      </span>
      <button
        aria-expanded={menuOpen}
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        className="mobile-menu-toggle"
        onClick={() => setMenuOpen((open) => !open)}
        type="button"
      >
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>
      <nav
        aria-label="Main navigation"
        className={`main-nav${menuOpen ? " main-nav-open" : ""}`}
      >
        {navItems.map((item) => {
          const isPageActive = pathname === item.href;
          const isActive = isPageActive || activeNavKey === item.key;

          return (
            <Link
              aria-current={
                isPageActive ? "page" : isActive ? "location" : undefined
              }
              className={isActive ? "is-active" : undefined}
              href={item.href}
              key={item.key}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
