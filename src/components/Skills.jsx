import { FiBarChart2, FiCode, FiDatabase, FiLayout, FiServer, FiTool } from "react-icons/fi";
import { skills } from "../data";
import { Section } from "./ui";

const icons = [FiCode, FiBarChart2, FiServer, FiLayout, FiDatabase, FiTool];

export default function Skills() {
  return (
    <Section id="skills" title="Skills" className="border-y border-line bg-surface/60" blurb="Technologies I work with, grouped by where they sit in the stack.">
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {skills.map((s, i) => {
          const Icon = icons[i % icons.length];
          return (
            <div key={s.group} data-reveal className="reveal" style={{ "--d": `${(i % 3) * 70}ms` }}>
              <div className="h-full rounded-2xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-accent">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-lg text-accent">
                    <Icon aria-hidden />
                  </span>
                  <h3 className="text-lg font-semibold tracking-tight">{s.group}</h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-line px-3 py-1.5 text-sm text-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
