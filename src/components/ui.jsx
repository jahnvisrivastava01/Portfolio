export const wrap = "w-full px-5 sm:px-8 lg:px-14 xl:px-20 2xl:px-28";

export function Section({ id, title, blurb, children, className = "" }) {
  return (
    <section id={id} className={`relative scroll-mt-24 ${className}`}>
      <div className={`${wrap} py-16 md:py-24`}>
        <header data-reveal className="reveal mb-10 max-w-2xl md:mb-14">
          <h2 className="text-[clamp(2rem,4.2vw,3rem)] font-bold leading-[1.08] tracking-[-0.035em]">{title}</h2>
          <div className="mt-4 h-1 w-10 rounded-full bg-accent" />
          {blurb && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{blurb}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}

export function Tag({ children }) {
  return (
    <span className="rounded-md border border-line bg-surface px-2.5 py-1 text-xs font-medium text-muted">
      {children}
    </span>
  );
}

export function Button({ href, children, variant = "primary", ...rest }) {
  const base =
    "group inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors duration-200";
  const styles =
    variant === "primary"
      ? "bg-accent text-on-accent hover:opacity-90"
      : "border border-line bg-surface text-ink hover:border-accent hover:text-accent";
  return (
    <a href={href} className={`${base} ${styles}`} {...rest}>
      {children}
    </a>
  );
}

