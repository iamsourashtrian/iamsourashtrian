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
    <header className="sticky top-0 z-20 flex h-[79px] items-center justify-between border-b border-line bg-paper px-[clamp(24px,7.15vw,112px)] max-[1100px]:px-[5vw] max-[600px]:h-[86px] max-[600px]:px-5">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-[3px] overflow-hidden bg-[#e8eee9]">
        <span className="block h-full w-full origin-left bg-moss transition-transform duration-100" style={{ transform: `scaleX(${progress})` }} />
      </div>
      <Link aria-label="I am sourashtrian home" className="inline-flex items-center gap-[11px]" href="/">
        <SunMark className="size-9 shrink-0 text-moss" />
        <span className="grid gap-[3px]">
          <span className="font-heading text-[17px] font-semibold tracking-[-.035em]">I am sourashtrian</span>
          <span className="text-[11px] leading-[1.4] tracking-[.07em] text-muted">Protect, Develop, Strengthen</span>
        </span>
      </Link>
      <span
        aria-live="polite"
        className="hidden max-[600px]:absolute max-[600px]:right-[68px] max-[600px]:bottom-1 max-[600px]:left-5 max-[600px]:block max-[600px]:overflow-hidden max-[600px]:text-ellipsis max-[600px]:whitespace-nowrap max-[600px]:text-[11px] max-[600px]:leading-[1.2] max-[600px]:text-muted"
      >
        You&apos;re viewing: {activeSectionInfo?.label ?? "Scroll to explore"}
      </span>
      <button
        aria-expanded={menuOpen}
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        className="hidden size-[38px] cursor-pointer place-items-center border border-line bg-transparent text-ink max-[1100px]:grid"
        onClick={() => setMenuOpen((open) => !open)}
        type="button"
      >
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>
      <nav
        aria-label="Main navigation"
        className={`flex items-center gap-[clamp(13px,1.7vw,25px)] max-[1100px]:absolute max-[1100px]:right-0 max-[1100px]:left-0 max-[1100px]:top-[calc(100%-1px)] max-[1100px]:flex-col max-[1100px]:items-stretch max-[1100px]:gap-0 max-[1100px]:border-b max-[1100px]:border-line max-[1100px]:bg-paper max-[1100px]:px-[5vw] max-[600px]:px-[21px] ${menuOpen ? "max-[1100px]:flex" : "max-[1100px]:hidden"}`}
      >
        {navItems.map((item) => {
          const isPageActive = pathname === item.href;
          const isActive = isPageActive || activeNavKey === item.key;

          return (
            <Link
              aria-current={
                isPageActive ? "page" : isActive ? "location" : undefined
              }
              className={`px-[10px] py-2 text-[13px] text-[#57544e] transition-colors hover:text-clay max-[1100px]:border-t max-[1100px]:border-line max-[1100px]:py-[14px] ${isActive ? "rounded-[3px] bg-[#e8eee9] text-moss max-[1100px]:px-[10px]" : "max-[1100px]:px-0"}`}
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
