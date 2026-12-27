import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiDownload, FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";
import { navLinks as links, profile } from "../data";
import { useTheme } from "../hooks";
import { wrap } from "./ui";

function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const dark = theme === "dark";
  return (
    <button
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={dark}
      title={dark ? "Light theme" : "Dark theme"}
      className="relative grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface text-lg text-ink transition-colors hover:border-accent hover:text-accent"
    >
      <FiSun className={`absolute transition-all duration-500 ${dark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0"}`} />
      <FiMoon className={`absolute transition-all duration-500 ${dark ? "rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100"}`} />
    </button>
  );
}

export default function Nav({ active }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const listRef = useRef(null);
  const pillRef = useRef(null);

  // Sliding highlight behind the active link (moved imperatively, no re-render)
  useLayoutEffect(() => {
    const place = () => {
      const pill = pillRef.current;
      const el = listRef.current?.querySelector('[aria-current="true"]');
      if (!pill) return;
      if (!el) {
        pill.style.opacity = "0";
        return;
      }
      pill.style.opacity = "1";
      pill.style.width = `${el.offsetWidth}px`;
      pill.style.transform = `translateX(${el.offsetLeft}px)`;
    };
    place();
    window.addEventListener("resize", place);
    document.fonts?.ready.then(place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1280 && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 pt-[calc(0.75rem+env(safe-area-inset-top))]">
        <div className={wrap}>
          <div
            className={`relative flex h-14 items-center justify-between gap-4 overflow-hidden rounded-2xl border px-2.5 backdrop-blur-xl transition-all duration-300 sm:px-3 ${
              scrolled
                ? "border-line bg-bg/85 shadow-[0_10px_30px_-14px_rgba(40,20,30,0.30)]"
                : "border-line/70 bg-bg/60"
            }`}
          >
            <a href="#top" className="flex items-center gap-3 rounded-xl py-1 pl-1 pr-2" aria-label="Back to top">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent text-sm font-bold tracking-tight text-on-accent">JS</span>
              <span className="hidden leading-tight sm:block">
                <span className="block text-base font-semibold tracking-tight">{profile.name}</span>
                <span className="block text-xs text-muted">{profile.role}</span>
              </span>
            </a>

            <nav aria-label="Primary" className="hidden xl:block">
              <ul ref={listRef} className="relative flex items-center gap-1 rounded-xl border border-line/70 bg-surface-2/60 p-1">
                <span
                  ref={pillRef}
                  aria-hidden
                  className="absolute left-0 top-1 h-[calc(100%-0.5rem)] rounded-lg border border-line bg-surface opacity-0 shadow-sm transition-[transform,width,opacity] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
                />
                {links.map((l) => {
                  const on = active === l.id;
                  return (
                    <li key={l.id}>
                      <a
                        href={`#${l.id}`}
                        aria-current={on ? "true" : undefined}
                        className={`relative z-10 block rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors duration-300 ${
                          on ? "text-ink" : "text-muted hover:text-ink"
                        }`}
                      >
                        {l.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={profile.resume}
                download="Jahnvi_Srivastava_Resume.pdf"
                className="group hidden h-10 items-center gap-2 rounded-xl bg-accent px-4 text-sm font-semibold text-on-accent transition-all duration-300 hover:shadow-[0_8px_24px_-10px_var(--accent)] sm:inline-flex"
              >
                <FiDownload className="transition-transform duration-300 group-hover:translate-y-0.5" /> Resume
              </a>
              <ThemeToggle />
              <button
                onClick={() => setOpen((o) => !o)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-menu"
                className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface text-xl transition-colors hover:border-accent xl:hidden"
              >
                {open ? <FiX /> : <FiMenu />}
              </button>
            </div>

            <span aria-hidden className="absolute inset-x-0 bottom-0 h-[2px] bg-transparent">
              <span className="block h-full origin-left bg-gradient-to-r from-accent to-secondary" style={{ transform: "scaleX(var(--p, 0))" }} />
            </span>
          </div>
        </div>
      </header>

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-40 overflow-y-auto bg-bg/95 px-5 pb-10 pt-[calc(6rem+env(safe-area-inset-top))] backdrop-blur-xl sm:px-8 xl:hidden"
        >
          <ul className="border-t border-line">
            {links.map((l, i) => (
              <li key={l.id} className="menu-item border-b border-line" style={{ "--i": i }}>
                <a
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between py-4 text-2xl font-semibold tracking-tight ${
                    active === l.id ? "text-accent" : "text-ink"
                  }`}
                >
                  {l.label}
                  <FiArrowUpRight className="text-xl text-faint" />
                </a>
              </li>
            ))}
          </ul>
          <a
            href={profile.resume}
            download="Jahnvi_Srivastava_Resume.pdf"
            onClick={() => setOpen(false)}
            className="menu-item mt-8 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-on-accent sm:hidden"
            style={{ "--i": links.length }}
          >
            <FiDownload /> Resume
          </a>
        </div>
      )}
    </>
  );
}
