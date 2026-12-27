import { FiArrowRight, FiMapPin } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { education, experience, profile, stats } from "../data";
import { useCountUp } from "../hooks";
import { Button, wrap } from "./ui";

function Stat({ value, label }) {
  const { ref, text } = useCountUp(value);
  return (
    <div ref={ref}>
      <dd className="text-4xl font-semibold leading-none tracking-[-0.03em] tabular-nums">{text}</dd>
      <dt className="mt-2 text-sm text-muted">{label}</dt>
    </div>
  );
}

export default function Hero() {
  const latest = experience[0];
  const uni = education[0];

  return (
    <section id="top" className="relative">
      <div aria-hidden className="hero-bg pointer-events-none absolute inset-0" />
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0" />
      <div className={`${wrap} relative flex min-h-[92svh] flex-col justify-center pb-20 pt-28 sm:pt-32 lg:pb-24 lg:pt-32`}>
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="fade-in inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm text-muted" style={{ "--d": "50ms" }}>
              <span className="pulse-dot relative h-2 w-2 rounded-full bg-accent" />
              Open to full-time opportunities
            </p>

            <h1 aria-label={profile.name} className="name mt-7 text-[clamp(2.25rem,5vw,4.25rem)] font-bold leading-[1.05] tracking-[-0.04em]">
              {profile.name.split(" ").map((w, n, all) => (
                <span key={w} aria-hidden className="inline-block whitespace-nowrap">
                  {[...w].map((c, k) => (
                    <span key={k} className="letter" style={{ "--i": k + all.slice(0, n).join("").length }}>{c}</span>
                  ))}
                  </span>
              )).flatMap((el, n) => (n ? [" ", el] : [el]))}
            </h1>
            <p className="fade-in mt-4 text-xl font-medium tracking-[-0.01em] text-accent sm:text-[1.65rem]" style={{ "--d": "250ms" }}>
              {profile.role}
            </p>

            <p className="fade-in mt-6 max-w-[58ch] text-lg leading-[1.7] text-muted sm:text-xl" style={{ "--d": "350ms" }}>
              {profile.summary}
            </p>

            <p className="fade-in mt-5 flex items-center gap-2 text-sm text-muted" style={{ "--d": "420ms" }}>
              <FiMapPin /> {profile.location}
            </p>

            <div className="fade-in mt-8 flex flex-wrap items-center gap-3" style={{ "--d": "500ms" }}>
              <Button href="#projects">
                View projects <FiArrowRight />
              </Button>
              <Button href="#contact" variant="secondary">
                Get in touch
              </Button>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="ml-1 p-2 text-xl text-muted transition-colors hover:text-accent">
                <FaGithub />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-2 text-xl text-muted transition-colors hover:text-accent">
                <FaLinkedin />
              </a>
            </div>
          </div>

          <aside className="fade-in lg:col-span-5" style={{ "--d": "600ms" }}>
            <dl className="divide-y divide-line rounded-2xl border border-line bg-surface/90 shadow-[0_24px_60px_-30px_color-mix(in_srgb,var(--accent)_35%,transparent)] backdrop-blur">
              <div className="grid grid-cols-[6.5rem_1fr] gap-4 p-5">
                <dt className="pt-0.5 text-xs font-semibold uppercase tracking-[0.08em] text-faint">Latest role</dt>
                <dd>
                  <p className="text-lg font-semibold tracking-tight">{latest.role}</p>
                  <p className="mt-0.5 text-sm text-muted">
                    {latest.company}, {latest.period}
                  </p>
                </dd>
              </div>
              <div className="grid grid-cols-[6.5rem_1fr] gap-4 p-5">
                <dt className="pt-0.5 text-xs font-semibold uppercase tracking-[0.08em] text-faint">Education</dt>
                <dd>
                  <p className="text-lg font-semibold tracking-tight">{uni.degree}</p>
                  <p className="mt-0.5 text-sm text-muted">
                    {uni.school}, {uni.period}
                  </p>
                </dd>
              </div>
              <div className="p-5">
                <dl className="grid grid-cols-3 gap-x-4 sm:gap-x-6">
                  {stats.map((s) => (
                    <Stat key={s.label} {...s} />
                  ))}
                </dl>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
