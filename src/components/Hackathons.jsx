import { hackathons } from "../data";
import { Section } from "./ui";

export default function Hackathons() {
  return (
    <Section id="hackathons" title="Hackathons" blurb="Hackathons and challenges I have taken part in. Tap a certificate to view it in full.">
      <ol className="relative ml-2 border-l border-line">
        {hackathons.map((h, i) => (
          <li key={h.name} data-reveal className="reveal relative pb-12 pl-8 last:pb-0 sm:pl-10" style={{ "--d": `${i * 70}ms` }}>
            <span aria-hidden className="absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full border-2 border-accent bg-bg" />
            <div className="grid gap-5 sm:grid-cols-[1fr_15rem] lg:grid-cols-[1fr_19rem] lg:gap-10">
              <div>
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{h.name}</h3>
                  {h.date && <p className="text-sm tabular-nums text-faint">{h.date}</p>}
                </div>
                <p className="mt-1 text-muted">{h.org}</p>
                <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-muted">{h.note}</p>
                {h.badge && (
                  <span className="mt-4 inline-block rounded-md bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">{h.badge}</span>
                )}
              </div>

              {h.image && (
                <a
                  href={h.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View the ${h.name} certificate in full`}
                  className="group block max-w-sm self-start overflow-hidden rounded-lg border border-line bg-surface shadow-sm transition-shadow duration-300 hover:shadow-lg sm:max-w-none"
                >
                  <img
                    src={h.image}
                    alt={`${h.name} certificate`}
                    width={h.size[0]}
                    height={h.size[1]}
                    loading="lazy"
                    className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
