import { useState } from "react";
import { FiArrowUpRight, FiPlus } from "react-icons/fi";
import { experience } from "../data";
import { Section, Tag } from "./ui";

export default function Experience() {
  const [open, setOpen] = useState(0);

  return (
    <Section
      id="experience"
      title="Experience"
      className="border-y border-line bg-surface/60"
      blurb="Internships across enterprise development, front-end and design. Select a role to see what I worked on."
    >
      <ol className="border-t border-line">
        {experience.map((job, i) => {
          const isOpen = open === i;
          const panel = `exp-panel-${i}`;
          return (
            <li key={`${job.company}-${job.role}`} data-reveal className="reveal border-b border-line" style={{ "--d": `${i * 70}ms` }}>
              <button
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                aria-controls={panel}
                className="group grid w-full grid-cols-[1fr_auto] items-start gap-x-6 gap-y-1 py-6 text-left lg:grid-cols-[13rem_1fr_auto] lg:gap-x-10 lg:py-8"
              >
                <span className="col-start-1 row-start-2 text-sm text-faint tabular-nums lg:col-start-1 lg:row-start-1 lg:pt-2">{job.period}</span>
                <span className="col-start-1 row-start-1 lg:col-start-2">
                  <span className="block text-xl font-semibold leading-tight tracking-tight transition-colors group-hover:text-accent sm:text-2xl">
                    {job.role}
                    {i === 0 && (
                      <span className="ml-3 inline-block rounded-full bg-accent-soft px-2.5 py-0.5 align-middle text-xs font-semibold text-accent">
                        Most recent
                      </span>
                    )}
                  </span>
                  <span className="mt-1 block text-base text-muted">{job.company}</span>
                </span>
                <span
                  aria-hidden
                  className={`col-start-2 row-start-1 row-span-2 mt-1 grid h-10 w-10 place-items-center rounded-lg border border-line text-lg transition-all duration-300 group-hover:border-accent group-hover:text-accent lg:col-start-3 lg:row-span-1 ${
                    isOpen ? "rotate-45 bg-accent text-on-accent !border-accent group-hover:!text-on-accent" : ""
                  }`}
                >
                  <FiPlus />
                </span>
              </button>

              <div id={panel} role="region" className="acc" data-open={isOpen}>
                <div>
                  <div className="pb-8 lg:grid lg:grid-cols-[13rem_1fr] lg:gap-x-10">
                    <span className="hidden lg:block" />
                    <div>
                      <ul className="max-w-[68ch] space-y-3 text-base leading-relaxed text-muted sm:text-base">
                        {job.points.map((p) => (
                          <li key={p} className="flex gap-3">
                            <span className="mt-[0.7em] h-px w-4 shrink-0 bg-secondary" />
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {job.stack.map((t) => (
                          <Tag key={t}>{t}</Tag>
                        ))}
                      </div>
                      {job.certificates?.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                          {job.certificates.map((c) => (
                            <a
                              key={c.href}
                              href={c.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="link-u inline-flex items-center gap-1 text-sm font-semibold text-accent"
                            >
                              {c.label} <FiArrowUpRight />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
