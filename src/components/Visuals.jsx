/* Small illustrative SVGs for each project card. Animations are driven by the
   .viz rules in index.css and start when the card scrolls into view. */

const H = 200;

function Market({ w }) {
  const all = [34, 48, 40, 62, 55, 78, 70, 92, 84, 60, 74, 96, 88, 70, 82, 100, 90, 76];
  const n = w > 400 ? 18 : 10;
  const vals = all.slice(0, n);
  const gap = (w - 48) / n;
  const bw = gap * 0.58;
  const peak = vals.indexOf(Math.max(...vals));
  const pts = vals.map((v, i) => [24 + i * gap + bw / 2, 172 - v * 1.15]);
  const d = "M" + pts.map((p) => p.map((n) => n.toFixed(1)).join(",")).join(" L");
  return (
    <>
      <line x1="24" x2={w - 24} y1="172" y2="172" className="stroke-line" />
      {vals.map((v, i) => (
        <rect
          key={i}
          className={`bar ${i === peak ? "fill-secondary" : "fill-accent/70"}`}
          style={{ "--i": i }}
          x={24 + i * gap}
          y={172 - v * 1.15}
          width={bw}
          height={v * 1.15}
          rx="3"
        />
      ))}
      <path d={d} pathLength="1" className="draw fill-none stroke-ink" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
      {["P10", "P50", "P90"].map((t, i) => (
        <g key={t} className="pop" style={{ "--i": i }} transform={`translate(${24 + i * 50} 12)`}>
          <rect width="42" height="20" rx="10" className="fill-surface stroke-line" />
          <text x="21" y="14" textAnchor="middle" fontSize="10.5" fontWeight="600" className="fill-muted">
            {t}
          </text>
        </g>
      ))}
    </>
  );
}

function Drive({ w }) {
  const names = [110, 84, 132, 96];
  const subs = [60, 48, 72, 52];
  const prog = [80, 80, 52, 0];
  return (
    <>
      {names.map((nw, i) => (
        <g key={i} className="pop" style={{ "--i": i }} transform={`translate(24 ${18 + i * 42})`}>
          <rect width={w - 48} height="34" rx="9" className="fill-surface stroke-line" />
          <rect x="11" y="9" width="16" height="16" rx="4" className={i === 0 ? "fill-secondary" : "fill-accent/80"} />
          <rect x="38" y="9" width={nw} height="6" rx="3" className="fill-ink/70" />
          <rect x="38" y="20" width={subs[i]} height="4" rx="2" className="fill-faint/40" />
          {i === 1 && (
            <path
              d={`M${w - 48 - 20} 10 l2.2 4.6 5 .7 -3.6 3.5 .9 5 -4.5 -2.4 -4.5 2.4 .9 -5 -3.6 -3.5 5 -.7z`}
              className="fill-secondary"
            />
          )}
          <rect x={w - 48 - 118} y="15" width="80" height="4" rx="2" className="fill-line" />
          <rect
            className="hbar fill-accent"
            style={{ "--i": i }}
            x={w - 48 - 118}
            y="15"
            width={prog[i]}
            height="4"
            rx="2"
          />
        </g>
      ))}
    </>
  );
}

function Resume({ w }) {
  const sp = w > 400 ? 150 : 90;
  const cw = w > 400 ? 110 : 78;
  const labels = ["Resume PDF", "TF-IDF", "Naive Bayes"];
  const cx = w - 62;
  return (
    <>
      {labels.map((t, i) => (
        <g key={t}>
          <g className="pop" style={{ "--i": i }} transform={`translate(${24 + i * sp} 80)`}>
            <rect width={cw} height="40" rx="10" className="fill-surface stroke-line" />
            <text x={cw / 2} y="24.5" textAnchor="middle" fontSize="11" fontWeight="600" className="fill-ink">
              {t}
            </text>
          </g>
          {i < 2 && (
            <path
              d={`M${24 + i * sp + cw + 4} 100 H${24 + (i + 1) * sp - 4}`}
              pathLength="1"
              className="draw stroke-accent"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />
          )}
        </g>
      ))}
      <path
        d={`M${24 + 2 * sp + cw + 4} 100 H${cx - 42}`}
        pathLength="1"
        className="draw stroke-accent"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx={cx} cy="100" r="30" className="fill-none stroke-line" strokeWidth="8" />
      <circle
        cx={cx}
        cy="100"
        r="30"
        pathLength="1"
        className="ring fill-none stroke-secondary"
        style={{ "--v": 0.78 }}
        strokeWidth="8"
        strokeLinecap="round"
        transform={`rotate(-90 ${cx} 100)`}
      />
      <text x={cx} y="104" textAnchor="middle" fontSize="11" fontWeight="600" className="fill-ink">
        Class
      </text>
    </>
  );
}

function Settle({ w }) {
  const shares = [38, 27, 21, 14];
  const px = 218;
  const pw = w > 400 ? 190 : 158;
  const gx = w - 150;
  return (
    <>
      {/* receipt */}
      <g className="pop" style={{ "--i": 0 }}>
        <rect x="24" y="16" width="176" height="168" rx="10" className="fill-surface stroke-line" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x="40" y={36 + i * 22} width={[78, 62, 92, 54][i]} height="6" rx="3" className="fill-ink/60" />
            <rect x="150" y={36 + i * 22} width="32" height="6" rx="3" className="fill-faint/50" />
          </g>
        ))}
        <line x1="40" x2="184" y1="126" y2="126" className="stroke-line" strokeDasharray="3 4" />
        <rect x="40" y="138" width="40" height="6" rx="3" className="fill-faint/50" />
        <rect x="150" y="138" width="32" height="6" rx="3" className="fill-faint/50" />
        <rect x="40" y="156" width="50" height="8" rx="4" className="fill-ink/80" />
        <rect x="140" y="156" width="42" height="8" rx="4" className="fill-accent" />
      </g>

      {/* shares split */}
      <text x={px} y="40" fontSize="11" fontWeight="600" className="fill-muted">
        Split by items
      </text>
      {(() => {
        let x = px;
        const fills = ["fill-accent", "fill-accent/60", "fill-secondary", "fill-secondary/50"];
        return shares.map((s, i) => {
          const sw = (pw * s) / 100;
          const el = (
            <rect
              key={i}
              className={`hbar ${fills[i]}`}
              style={{ "--i": i }}
              x={x + (i ? 2 : 0)}
              y="52"
              width={Math.max(sw - (i ? 2 : 0), 2)}
              height="16"
              rx="4"
            />
          );
          x += sw;
          return el;
        });
      })()}
      <g className="pop" style={{ "--i": 3 }} transform={`translate(${px} 88)`}>
        <rect width="86" height="22" rx="11" className="fill-accent/15 stroke-accent" />
        <text x="43" y="15" textAnchor="middle" fontSize="11" fontWeight="600" className="fill-accent">
          Balanced ✓
        </text>
      </g>
      <g className="pop" style={{ "--i": 4 }} transform={`translate(${px} 124)`}>
        <rect width={pw} height="22" rx="6" className="fill-surface stroke-line" />
        <text x="10" y="15" fontSize="10.5" className="fill-muted">
          GST + delivery, pro rata
        </text>
      </g>

      {/* debt graph (wide only) */}
      {w > 400 && (
        <g transform={`translate(${gx} 0)`}>
          {[
            ["M20 50 L120 50", 0],
            ["M20 50 L70 140", 1],
            ["M120 50 L70 140", 2],
          ].map(([d, i]) => (
            <path key={i} d={d} pathLength="1" className="draw stroke-accent/70" strokeWidth="2" fill="none" strokeLinecap="round" />
          ))}
          {[
            [20, 50],
            [120, 50],
            [70, 140],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="11" className="pop fill-surface stroke-secondary" style={{ "--i": i }} strokeWidth="2.5" />
          ))}
          <text x="70" y="182" textAnchor="middle" fontSize="10.5" className="fill-muted">
            fewest transfers
          </text>
        </g>
      )}
    </>
  );
}

function FinSight({ w }) {
  const bars = [150, 118, 86, 58];
  const bx = 232;
  const bmax = w > 400 ? 170 : 140;
  const gx = w - 130;
  return (
    <>
      {/* ROC */}
      <rect x="24" y="16" width="176" height="168" rx="10" className="fill-surface stroke-line" />
      <line x1="40" y1="168" x2="184" y2="32" className="stroke-faint/50" strokeDasharray="4 5" />
      <path d="M40 168 C 48 70, 84 40, 184 32 L184 168 Z" className="pop fill-accent/10" style={{ "--i": 3 }} />
      <path d="M40 168 C 48 70, 84 40, 184 32" pathLength="1" className="draw fill-none stroke-accent" strokeWidth="3" strokeLinecap="round" />
      <text x="40" y="36" fontSize="10.5" fontWeight="600" className="fill-muted">
        ROC
      </text>

      {/* permutation importance */}
      <text x={bx} y="38" fontSize="11" fontWeight="600" className="fill-muted">
        Feature importance
      </text>
      {bars.map((b, i) => (
        <g key={i}>
          <rect x={bx} y={54 + i * 30} width="22" height="6" rx="3" className="fill-faint/40" />
          <rect
            className={`hbar ${i === 0 ? "fill-secondary" : "fill-accent/75"}`}
            style={{ "--i": i }}
            x={bx + 30}
            y={50 + i * 30}
            width={(b / 150) * (bmax - 40)}
            height="14"
            rx="4"
          />
        </g>
      ))}

      {/* confusion matrix (wide only) */}
      {w > 400 && (
        <g transform={`translate(${gx} 54)`}>
          {[
            [0, 0, "fill-accent"],
            [1, 0, "fill-accent/20"],
            [0, 1, "fill-accent/20"],
            [1, 1, "fill-accent"],
          ].map(([cx, cy, cls], i) => (
            <rect key={i} className={`pop ${cls}`} style={{ "--i": i }} x={cx * 52} y={cy * 52} width="48" height="48" rx="8" />
          ))}
          <text x="50" y="118" textAnchor="middle" fontSize="10.5" className="fill-muted">
            Confusion matrix
          </text>
        </g>
      )}
    </>
  );
}


function Relay({ w }) {
  const wide = w > 400;
  const lw = wide ? 230 : 150;
  const sx = 24 + lw + 50;
  const sw = wide ? 190 : 150;
  const n = wide ? 24 : 14;
  const heights = [20, 28, 24, 36, 30, 48, 42, 56, 50, 38, 44, 60, 52, 40, 46, 64, 58, 44, 50, 66, 60, 48, 54, 70].slice(0, n);
  const gap = (w - 48) / n;
  const bw = gap * 0.6;
  return (
    <>
      <g className="pop" style={{ "--i": 0 }} transform="translate(24 18)">
        <rect width={lw} height="34" rx="9" className="fill-surface stroke-line" />
        <rect x="12" y="9" width={lw - 60} height="4" rx="2" className="fill-ink/60" />
        <rect x="12" y="17" width={lw - 40} height="4" rx="2" className="fill-faint/50" />
        <rect x="12" y="25" width={lw - 90} height="4" rx="2" className="fill-faint/40" />
      </g>
      <path
        d={`M${24 + lw + 8} 35 H${sx - 8}`}
        pathLength="1"
        className="draw stroke-accent"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <text x={(24 + lw + sx) / 2} y="28" textAnchor="middle" fontSize="9.5" fontWeight="600" className="fill-muted">
        302
      </text>
      <g className="pop" style={{ "--i": 1 }} transform={`translate(${sx} 18)`}>
        <rect width={sw} height="34" rx="9" className="fill-accent/15 stroke-accent" />
        <text x={sw / 2} y="21.5" textAnchor="middle" fontSize="11" fontWeight="600" className="fill-accent">
          relay62/aZ3k9
        </text>
      </g>

      {[
        ["Human", "fill-accent/75", 24],
        ["Bot", "fill-secondary", 92],
      ].map(([t, cls, x]) => (
        <g key={t} className="pop" style={{ "--i": 2 }}>
          <circle cx={x + 5} cy="78" r="4" className={cls} />
          <text x={x + 14} y="82" fontSize="10.5" className="fill-muted">
            {t}
          </text>
        </g>
      ))}

      <line x1="24" x2={w - 24} y1="182" y2="182" className="stroke-line" />
      {heights.map((h, i) => (
        <g key={i}>
          <rect className="bar fill-accent/75" style={{ "--i": i }} x={24 + i * gap} y={182 - h * 0.78} width={bw} height={h * 0.78} rx="2" />
          <rect className="bar fill-secondary" style={{ "--i": i }} x={24 + i * gap} y={182 - h} width={bw} height={h * 0.22} rx="2" />
        </g>
      ))}
    </>
  );
}

function Translate({ w }) {
  const wide = w > 400;
  const cw = wide ? 230 : 150;
  const rx = w - 24 - cw;
  const mid = (24 + cw + rx) / 2;
  const langs = ["EN", "FR", "HI", "ES", "DE", "IT"];
  const step = wide ? 60 : 46;
  return (
    <>
      {[
        [24, "English", "Good morning", false],
        [rx, "French", "Bonjour", true],
      ].map(([x, label, text, on]) => (
        <g key={label} className="pop" style={{ "--i": on ? 1 : 0 }} transform={`translate(${x} 16)`}>
          <rect width={cw} height="78" rx="10" className={on ? "fill-accent/10 stroke-accent" : "fill-surface stroke-line"} />
          <text x="14" y="22" fontSize="10" fontWeight="600" className="fill-muted">
            {label}
          </text>
          <text x="14" y="52" fontSize={wide ? 17 : 15} fontWeight="600" className="fill-ink">
            {text}
          </text>
          {on && (
            <g transform={`translate(${cw - 30} 56)`} className="fill-none stroke-accent" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M0 -3 h4 l5 -4 v14 l-5 -4 h-4 z" />
              <path d="M12 -3 q3 3 0 6" />
              <path d="M15 -6 q6 6 0 12" />
            </g>
          )}
        </g>
      ))}

      <g className="pop" style={{ "--i": 2 }}>
        <circle cx={mid} cy="55" r="13" className="fill-surface stroke-line" />
        <path
          d={`M${mid - 6} 51 h12 m-4 -3 l4 3 -4 3 M${mid + 6} 59 h-12 m4 -3 l-4 3 4 3`}
          className="fill-none stroke-accent"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {langs.map((l, i) => (
        <g key={l} className="pop" style={{ "--i": i + 1 }} transform={`translate(${24 + i * step} 118)`}>
          <rect width={step - 6} height="24" rx="12" className={i === 1 ? "fill-accent stroke-accent" : "fill-surface stroke-line"} />
          <text x={(step - 6) / 2} y="16" textAnchor="middle" fontSize="10.5" fontWeight="600" className={i === 1 ? "fill-bg" : "fill-muted"}>
            {l}
          </text>
        </g>
      ))}

      {["Listen", "Copy"].map((t, i) => (
        <g key={t} className="pop" style={{ "--i": i + 5 }} transform={`translate(${24 + i * 76} 158)`}>
          <rect width="68" height="24" rx="7" className="fill-surface stroke-line" />
          <text x="34" y="16" textAnchor="middle" fontSize="10.5" fontWeight="600" className="fill-ink">
            {t}
          </text>
        </g>
      ))}
    </>
  );
}

function Aqi({ w }) {
  const hist = [96, 110, 124, 118, 132, 150, 140, 128, 120, 134, 152, 146, 130, 122];
  const fc = [122, 118, 112, 126, 140, 132, 120, 110, 104];
  const total = hist.length + fc.length - 1;
  const gap = (w - 48) / (total - 1);
  const X = (i) => 24 + i * gap;
  const Y = (val) => 176 - val * 0.72;
  const histPts = hist.map((val, i) => [X(i), Y(val)]);
  const fcPts = fc.map((val, j) => [X(hist.length - 1 + j), Y(val)]);
  const line = (pts) => "M" + pts.map((p) => p.map((n) => n.toFixed(1)).join(",")).join(" L");
  const upper = fc.map((val, j) => [X(hist.length - 1 + j), Y(val + j * 3.5)]);
  const lower = fc.map((val, j) => [X(hist.length - 1 + j), Y(val - j * 3.5)]).reverse();
  const band = line(upper) + " L" + lower.map((p) => p.map((n) => n.toFixed(1)).join(",")).join(" L") + " Z";
  const nowX = X(hist.length - 1);
  return (
    <>
      {[70, 110, 150].map((y) => (
        <line key={y} x1="24" x2={w - 24} y1={y} y2={y} className="stroke-line" strokeDasharray="2 5" />
      ))}
      <line x1="24" x2={w - 24} y1="176" y2="176" className="stroke-line" />

      <path d={band} className="pop fill-accent/12" style={{ "--i": 3 }} />
      <path d={line(histPts)} pathLength="1" className="draw fill-none stroke-ink" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      <path
        d={line(fcPts)}
        className="pop fill-none stroke-accent"
        style={{ "--i": 4 }}
        strokeWidth="2.5"
        strokeDasharray="6 5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <g className="pop" style={{ "--i": 2 }}>
        <line x1={nowX} x2={nowX} y1="34" y2="176" className="stroke-secondary" strokeWidth="1.5" />
        <circle cx={nowX} cy={Y(hist[hist.length - 1])} r="4.5" className="fill-secondary" />
        <text x={nowX - 6} y="46" textAnchor="end" fontSize="10.5" fontWeight="600" className="fill-muted">
          Now
        </text>
        <text x={X(total - 1)} y="196" textAnchor="end" fontSize="10.5" fontWeight="600" className="fill-accent">
          +72h
        </text>
      </g>

      {[
        ["Observed", "fill-ink", 24],
        ["Forecast", "fill-accent", 104],
      ].map(([t, cls, x], i) => (
        <g key={t} className="pop" style={{ "--i": i }}>
          <rect x={x} y="12" width="14" height="4" rx="2" className={cls} />
          <text x={x + 20} y="18" fontSize="10.5" className="fill-muted">
            {t}
          </text>
        </g>
      ))}
    </>
  );
}

const map = { market: Market, drive: Drive, resume: Resume, settle: Settle, finsight: FinSight, relay: Relay, translate: Translate, aqi: Aqi };
const labels = {
  market: "Bar chart of job listings with salary percentile markers",
  drive: "File list with upload progress bars",
  resume: "Resume classification pipeline from PDF to TF-IDF to Naive Bayes",
  settle: "Receipt split by items with a balanced-total check",
  finsight: "ROC curve, feature importance bars and confusion matrix",
  relay: "A long URL shortened to a Base62 link, with a human versus bot click chart",
  translate: "Translator panel from English to French with language chips and listen and copy controls",
  aqi: "Line chart of observed air quality with a dashed 72-hour forecast band",
};

export default function Visual({ kind, wide = false }) {
  const w = wide ? 640 : 400;
  const Comp = map[kind] || Market;
  return (
    <svg viewBox={`0 0 ${w} ${H}`} className="h-full w-full" role="img" aria-label={labels[kind]}>
      <Comp w={w} />
    </svg>
  );
}
