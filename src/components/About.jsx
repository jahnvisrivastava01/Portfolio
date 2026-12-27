import { achievements, education, leadership } from "../data";
import { wrap } from "./ui";

function Label({ children }) {
  return <h3 className="text-lg font-semibold tracking-tight">{children}</h3>;
}

export default function About() {
  return (
    <div className={`${wrap} pb-20`}>
      <div className="grid gap-x-14 gap-y-14 lg:grid-cols-12">
        <div className="space-y-14 lg:col-span-7">
          <div data-reveal className="reveal">
            <Label>Education</Label>
            <ul className="mt-4 border-t border-line">
              {education.map((e) => (
                <li key={e.school} className="border-b border-line py-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <p className="text-xl font-semibold tracking-tight sm:text-2xl">{e.school}</p>
                    <p className="text-sm tabular-nums text-faint">{e.period}</p>
                  </div>
                  <p className="mt-1.5 text-muted">{e.degree}</p>
                  <p className="mt-1 font-semibold text-accent">{e.detail}</p>
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal className="reveal" style={{ "--d": "100ms" }}>
            <Label>Achievements</Label>
            <ul className="mt-4 border-t border-line">
              {achievements.map((a) => (
                <li key={a} className="flex gap-3 border-b border-line py-3.5 text-muted">
                  <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div data-reveal className="reveal lg:col-span-5" style={{ "--d": "100ms" }}>
          <div className="rounded-xl border border-l-4 border-line border-l-secondary bg-surface p-6 sm:p-8">
            <Label>Leadership</Label>
            <p className="mt-4 text-lg font-semibold">{leadership.title}</p>
            <p className="text-sm text-muted">{leadership.org}</p>
            <p className="mt-0.5 text-sm tabular-nums text-faint">{leadership.period}</p>
            <ul className="mt-5 space-y-3 text-base leading-relaxed text-muted">
              {leadership.points.map((p) => (
                <li key={p} className="flex gap-3">
                  <span className="mt-[0.7em] h-px w-4 shrink-0 bg-secondary" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
