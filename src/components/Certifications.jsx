import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { certifications } from "../data";
import { useInView } from "../hooks";
import { Section } from "./ui";

const tabs = [
  { id: "all", label: "All" },
  { id: "internship", label: "Internships" },
  { id: "dev", label: "Development" },
  { id: "data", label: "Data & AI" },
  { id: "security", label: "Security & Career" },
];

function CertCard({ c, k }) {
  const [ref, seen] = useInView();
  const href = c.url || c.image;
  const Wrapper = href ? "a" : "div";
  const linkProps = href ? { href, target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <li ref={ref} className={`reveal ${seen ? "is-visible" : ""}`} style={{ "--d": `${(k % 4) * 60}ms` }}>
      <Wrapper
        {...linkProps}
        className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors duration-300 hover:border-accent/60"
      >
        <div className="aspect-[301/157] overflow-hidden border-b border-line bg-surface-2">
          {c.badge || c.image ? (
            <img
              src={c.badge || c.image}
              alt=""
              width="301"
              height="157"
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
            />
          ) : (
            <div className="flex h-full flex-col justify-between bg-gradient-to-br from-accent-soft to-transparent p-5">
              <span className="text-xs font-semibold uppercase tracking-[0.08em] text-faint">Certificate</span>
              <span className="text-2xl font-bold leading-tight tracking-tight">{c.issuer}</span>
            </div>
          )}
        </div>
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-faint">
            {c.issuer}
            {c.date ? ` · ${c.date}` : ""}
          </p>
          <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight">{c.name}</h3>
          {href && (
            <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-accent">
              View certificate
              <FiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          )}
        </div>
      </Wrapper>
    </li>
  );
}

export default function Certifications() {
  const [tab, setTab] = useState("all");
  const count = (t) => (t === "all" ? certifications.length : certifications.filter((c) => c.category === t).length);
  const shown = certifications.filter((c) => tab === "all" || c.category === tab);

  return (
    <Section
      id="certifications"
      title="Certifications"
      className="border-y border-line bg-surface/60"
      blurb="Courses, workshops and badges I have completed. Open a card to view the certificate."
    >
      <div
        role="group"
        aria-label="Filter certifications"
        className="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [scrollbar-width:none]"
      >
        {tabs.map((t) => {
          const on = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              aria-pressed={on}
              className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition-colors ${
                on ? "border-accent bg-accent text-on-accent" : "border-line bg-surface text-muted hover:border-accent/60 hover:text-ink"
              }`}
            >
              {t.label}
              <span className={`text-xs tabular-nums ${on ? "opacity-80" : "text-faint"}`}>{count(t.id)}</span>
            </button>
          );
        })}
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {shown.map((c, k) => (
          <CertCard key={`${tab}-${c.name}`} c={c} k={k} />
        ))}
      </ul>
    </Section>
  );
}
