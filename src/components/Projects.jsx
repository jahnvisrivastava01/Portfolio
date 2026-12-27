import { useEffect, useRef, useState } from "react";
import { FaGithub } from "react-icons/fa";
import { FiArrowRight, FiArrowUpRight, FiX } from "react-icons/fi";
import { projects } from "../data";
import { useInView } from "../hooks";
import { glow } from "../utils";
import Visual from "./Visuals";
import { Section, Tag } from "./ui";

const catLabels = { fullstack: "Full Stack", data: "Data & ML", backend: "Backend & Tools" };

function parts(p) {
  const [name, sub] = p.title.split(" — ");
  return { name, sub, cats: p.category.map((c) => catLabels[c]).join(" · ") };
}

function LinkButtons({ p, className = "" }) {
  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {p.live && (
        <a
          href={p.live}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-bg transition-colors hover:bg-accent hover:text-on-accent"
        >
          Live demo <FiArrowUpRight />
        </a>
      )}
      {p.github && (
        <a
          href={p.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
        >
          <FaGithub /> Code
        </a>
      )}
    </div>
  );
}

function Card({ p, k, onOpen }) {
  const [ref, seen] = useInView();
  const { name, sub, cats } = parts(p);
  const shown = p.stack.slice(0, 4);
  const extra = p.stack.length - shown.length;

  return (
    <article
      ref={ref}
      onPointerMove={glow}
      style={{ "--d": `${(k % 3) * 80}ms` }}
      className={`reveal ${seen ? "is-visible" : ""} card-glow group flex flex-col overflow-hidden rounded-xl border border-line bg-surface transition-[border-color,box-shadow] duration-300 hover:border-accent/60 hover:shadow-[0_20px_50px_-30px_color-mix(in_srgb,var(--accent)_45%,transparent)]`}
    >
      <div className="viz aspect-[2/1] border-b border-line bg-gradient-to-br from-accent-soft to-surface-2">
        <Visual kind={p.visual} />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-faint">{sub || cats}</p>
        <h3 className="mt-2 text-xl font-semibold leading-snug tracking-tight">{name}</h3>
        <p className="mt-2 text-base leading-relaxed text-muted">{p.tagline}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {shown.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
          {extra > 0 && <Tag>+{extra}</Tag>}
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
          <LinkButtons p={p} />
          <button
            onClick={() => onOpen(p)}
            className="inline-flex items-center gap-1 text-sm font-semibold text-accent transition-colors hover:text-ink"
          >
            Details <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </article>
  );
}

function ProjectDialog({ p, onClose }) {
  const ref = useRef(null);
  const { name, sub, cats } = parts(p);

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      if (d?.open) d.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
      aria-labelledby="project-dialog-title"
      className="m-auto max-h-[88vh] w-[calc(100%-1.5rem)] max-w-3xl overflow-y-auto overscroll-contain rounded-2xl border border-line bg-surface p-0 text-ink shadow-2xl backdrop:bg-black/55 backdrop:backdrop-blur-sm"
    >
      <div className="is-visible">
        <div className="viz aspect-[2/1] border-b border-line bg-gradient-to-br from-accent-soft to-surface-2 sm:aspect-[16/5]">
          <Visual kind={p.visual} wide />
        </div>
      </div>

      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-faint">{sub || cats}</p>
            <h3 id="project-dialog-title" className="mt-2 text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
              {name}
            </h3>
            <p className="mt-2 text-lg font-medium text-accent">{p.tagline}</p>
            <LinkButtons p={p} className="mt-5" />
          </div>
          <button
            onClick={() => ref.current?.close()}
            aria-label="Close project details"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-line text-lg transition-colors hover:border-accent hover:text-accent"
          >
            <FiX />
          </button>
        </div>

        <ul className="mt-6 space-y-3 text-base leading-relaxed text-muted">
          {p.points.map((pt) => (
            <li key={pt} className="flex gap-3">
              <span className="mt-[0.7em] h-px w-4 shrink-0 bg-secondary" />
              <span>{pt}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {p.stack.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>

      </div>
    </dialog>
  );
}

const filters = [
  { id: "all", label: "All" },
  { id: "fullstack", label: "Full Stack" },
  { id: "data", label: "Data & ML" },
  { id: "backend", label: "Backend & Tools" },
];

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState(null);
  const count = (f) => (f === "all" ? projects.length : projects.filter((p) => p.category.includes(f)).length);
  const shown = projects.filter((p) => filter === "all" || p.category.includes(filter));

  return (
    <Section id="projects" title="Projects" blurb="Selected full-stack, backend, data and ML projects, built end to end. Open Details for the full story.">
      <div
        role="group"
        aria-label="Filter projects"
        className="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [scrollbar-width:none]"
      >
        {filters.map((f) => {
          const on = filter === f.id;
          return (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              aria-pressed={on}
              className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition-colors ${
                on ? "border-accent bg-accent text-on-accent" : "border-line bg-surface text-muted hover:border-accent/60 hover:text-ink"
              }`}
            >
              {f.label}
              <span className={`text-xs tabular-nums ${on ? "opacity-80" : "text-faint"}`}>{count(f.id)}</span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {shown.map((p, k) => (
          <Card key={`${filter}-${p.title}`} p={p} k={k} onOpen={setOpen} />
        ))}
      </div>

      <p data-reveal className="reveal mt-10 text-muted">
        More on{" "}
        <a href="https://github.com/jahnvisrivastava01" target="_blank" rel="noopener noreferrer" className="link-u font-semibold text-ink">
          GitHub
        </a>
        .
      </p>

      {open && <ProjectDialog key={open.title} p={open} onClose={() => setOpen(null)} />}
    </Section>
  );
}
