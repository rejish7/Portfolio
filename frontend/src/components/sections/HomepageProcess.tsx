"use client";

import { useId, useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";

type DiagramMode =
  | "discovery"
  | "audit"
  | "strategy"
  | "implementation"
  | "validation"
  | "reporting";

type Step = {
  number: string;
  title: string;
  description: string;
  mode: DiagramMode;
};

const steps: Step[] = [
  {
    number: "01",
    title: "Discovery Call",
    description:
      "We discuss your business goals, current SEO challenges, and website issues.",
    mode: "discovery",
  },
  {
    number: "02",
    title: "Technical SEO Audit",
    description:
      "I perform a comprehensive audit of your website covering crawlability, Core Web Vitals, structured data, and JavaScript SEO.",
    mode: "audit",
  },
  {
    number: "03",
    title: "Strategy & Prioritization",
    description:
      "I create a prioritized action plan based on impact and effort, with clear timelines.",
    mode: "strategy",
  },
  {
    number: "04",
    title: "Implementation",
    description:
      "I implement fixes directly on your website, no PDF-only reports. Code changes, schema markup, speed fixes.",
    mode: "implementation",
  },
  {
    number: "05",
    title: "Testing & Validation",
    description:
      "I verify every fix with Google Search Console, PageSpeed Insights, and real-world testing.",
    mode: "validation",
  },
  {
    number: "06",
    title: "Reporting & Monitoring",
    description:
      "You receive a detailed report of all changes, results, and ongoing recommendations.",
    mode: "reporting",
  },
];

const MONO = "var(--font-mono)";

function T({
  x,
  y,
  children,
  tone = "fg",
  size = 9.5,
  anchor = "middle",
  weight,
}: {
  x: number;
  y: number;
  children: ReactNode;
  tone?: "fg" | "muted" | "primary";
  size?: number;
  anchor?: "start" | "middle" | "end";
  weight?: number;
}) {
  const color =
    tone === "primary"
      ? "var(--primary)"
      : tone === "muted"
        ? "var(--muted-foreground)"
        : "var(--foreground)";
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize={size}
      fontWeight={weight}
      style={{ fill: color, fontFamily: MONO }}
    >
      {children}
    </text>
  );
}

function Box({
  x,
  y,
  w,
  h,
  active = false,
  rx = 8,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  active?: boolean;
  rx?: number;
}) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={rx}
      strokeWidth={active ? 1.5 : 1}
      style={{
        fill: "var(--secondary)",
        stroke: active ? "var(--primary)" : "var(--border)",
      }}
    />
  );
}

function Link({
  x1,
  y1,
  x2,
  y2,
  active = false,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  active?: boolean;
}) {
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      strokeWidth={active ? 1.5 : 1.2}
      style={{ stroke: active ? "var(--primary)" : "var(--border)" }}
    />
  );
}

function ProcessSchematic({ mode, label }: { mode: DiagramMode; label: string }) {
  const rawId = useId();
  const gridId = `proc-grid-${rawId.replace(/[^a-zA-Z0-9]/g, "")}`;

  return (
    <svg
      viewBox="0 0 420 200"
      preserveAspectRatio="xMidYMid meet"
      className="absolute inset-0 h-full w-full"
      role="img"
      aria-label={label}
    >
      <defs>
        <pattern id={gridId} width="20" height="20" patternUnits="userSpaceOnUse">
          <path
            d="M 20 0 L 0 0 0 20"
            fill="none"
            stroke="var(--border)"
            strokeWidth="1"
            opacity="0.6"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${gridId})`} />

      {mode === "discovery" && (
        <g>
          <Box x={30} y={72} w={96} h={56} />
          <T x={78} y={98}>
            CLIENT
          </T>
          <T x={78} y={114} tone="muted" size={8}>
            GOALS · ISSUES
          </T>
          <Link x1={126} y1={100} x2={160} y2={100} active />
          <Box x={160} y={58} w={100} h={84} active />
          <T x={210} y={92} tone="primary">
            DISCOVERY
          </T>
          <T x={210} y={110} tone="muted" size={8}>
            SCOPE · PRIORITIES
          </T>
          <Link x1={260} y1={100} x2={294} y2={100} />
          <Box x={294} y={72} w={96} h={56} />
          <T x={342} y={98}>
            ROADMAP
          </T>
          <T x={342} y={114} tone="muted" size={8}>
            NEXT STEPS
          </T>
        </g>
      )}

      {mode === "audit" && (
        <g>
          <Box x={26} y={72} w={96} h={56} />
          <T x={74} y={98}>
            CRAWLER
          </T>
          <T x={74} y={114} tone="muted" size={8}>
            FETCH · RENDER
          </T>
          <Link x1={122} y1={100} x2={156} y2={100} active />
          <Box x={156} y={54} w={110} h={92} active />
          <T x={211} y={88} tone="primary">
            AUDIT ENGINE
          </T>
          <T x={211} y={106} tone="muted" size={8}>
            CWV · SCHEMA · JS
          </T>
          <T x={211} y={122} tone="muted" size={8}>
            CRAWLABILITY
          </T>
          <Link x1={266} y1={100} x2={300} y2={100} />
          <Box x={300} y={72} w={94} h={56} />
          <T x={347} y={98}>
            FINDINGS
          </T>
          <T x={347} y={114} tone="muted" size={8}>
            PRIORITIZED
          </T>
        </g>
      )}

      {mode === "strategy" && (
        <g>
          {[
            { y: 34, label: "HIGH IMPACT", w: 330, active: true },
            { y: 84, label: "QUICK WINS", w: 244, active: false },
            { y: 134, label: "LONG TERM", w: 168, active: false },
          ].map((row) => (
            <g key={row.label}>
              <Box x={40} y={row.y} w={340} h={34} rx={7} active={row.active} />
              <rect
                x={40}
                y={row.y}
                width={row.w}
                height={34}
                rx={7}
                style={{ fill: "var(--primary)" }}
                opacity={row.active ? 0.18 : 0.08}
              />
              <T
                x={56}
                y={row.y + 21}
                anchor="start"
                size={9}
                tone={row.active ? "primary" : "fg"}
              >
                {row.label}
              </T>
            </g>
          ))}
        </g>
      )}

      {mode === "implementation" && (
        <g>
          {[
            { y: 32, label: "CODE FIXES · NEXT.JS / REACT / DJANGO", active: true },
            { y: 82, label: "SCHEMA MARKUP · JSON-LD", active: false },
            { y: 132, label: "SPEED · CORE WEB VITALS", active: false },
          ].map((layer) => (
            <g key={layer.label}>
              <Box x={44} y={layer.y} w={332} h={36} rx={7} active={layer.active} />
              <T
                x={210}
                y={layer.y + 22}
                size={9}
                tone={layer.active ? "primary" : "fg"}
              >
                {layer.label}
              </T>
            </g>
          ))}
        </g>
      )}

      {mode === "validation" && (
        <g>
          {[
            { x: 46, label: "SEARCH CONSOLE" },
            { x: 162, label: "PAGESPEED" },
            { x: 278, label: "REAL WORLD" },
          ].map((tile) => (
            <g key={tile.label}>
              <Box x={tile.x} y={40} w={96} h={120} rx={10} active />
              <T x={tile.x + 48} y={68} size={8.5} tone="muted">
                {tile.label}
              </T>
              <circle
                cx={tile.x + 48}
                cy={104}
                r={15}
                strokeWidth={1.5}
                fill="none"
                style={{ stroke: "var(--primary)" }}
              />
              <path
                d={`M ${tile.x + 41} 104 l 5 5 l 10 -11`}
                fill="none"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ stroke: "var(--primary)" }}
              />
              <rect
                x={tile.x + 16}
                y={134}
                width={64}
                height={4}
                rx={2}
                style={{ fill: "var(--border)" }}
              />
              <rect
                x={tile.x + 16}
                y={134}
                width={64}
                height={4}
                rx={2}
                style={{ fill: "var(--primary)" }}
              />
            </g>
          ))}
        </g>
      )}

      {mode === "reporting" && (
        <g>
          <Box x={38} y={34} w={150} h={132} />
          <T x={56} y={60} anchor="start">
            REPORT
          </T>
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={56}
              y={76 + i * 20}
              width={i === 3 ? 74 : 114}
              height={6}
              rx={3}
              style={{ fill: "var(--muted-foreground)" }}
              opacity={0.35}
            />
          ))}
          <path
            d="M 212 146 L 252 124 L 288 132 L 328 96 L 374 66"
            fill="none"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ stroke: "var(--primary)" }}
          />
          <circle cx={374} cy={66} r={4.5} style={{ fill: "var(--primary)" }} />
          <path
            d="M 212 166 L 374 166"
            fill="none"
            strokeWidth={1}
            strokeDasharray="3 3"
            style={{ stroke: "var(--border)" }}
          />
          <T x={212} y={184} anchor="start" size={8} tone="muted">
            ONGOING MONITORING
          </T>
        </g>
      )}
    </svg>
  );
}

export function HomepageProcess() {
  const [activeNumber, setActiveNumber] = useState<string>(steps[0].number);
  const activeIndex = Math.max(
    0,
    steps.findIndex((s) => s.number === activeNumber)
  );
  const active = steps[activeIndex];

  return (
    <section
      className="py-20 md:py-24 bg-accent/20"
      aria-labelledby="process-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-wider text-primary font-mono mb-3 inline-block">
            HOW I WORK
          </span>
          <h2
            id="process-heading"
            className="text-3xl sm:text-4xl font-bold mb-4"
          >
            My Technical SEO Process
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Every engagement follows a proven process. Rejish Khanal delivers
            measurable results.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start lg:items-stretch">
          <div className="lg:col-span-6 divide-y divide-border border-y border-border">
            {steps.map((step) => {
              const isSelected = step.number === activeNumber;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveNumber(step.number)}
                  aria-pressed={isSelected}
                  className="w-full text-left py-6 flex items-start justify-between gap-6 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm"
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className={`font-mono text-sm tabular-nums transition-colors ${
                        isSelected
                          ? "text-primary"
                          : "text-muted-foreground group-hover:text-foreground"
                      }`}
                    >
                      {step.number}
                    </span>
                    <div>
                      <h3
                        className={`text-xl md:text-2xl font-semibold transition-colors ${
                          isSelected
                            ? "text-foreground"
                            : "text-muted-foreground group-hover:text-foreground"
                        }`}
                      >
                        {step.title}
                      </h3>
                      {isSelected && (
                        <motion.p
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.25 }}
                          className="mt-2.5 text-sm text-muted-foreground leading-relaxed"
                        >
                          {step.description}
                        </motion.p>
                      )}
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`mt-2 w-2 h-2 rounded-full transition-colors shrink-0 ${
                      isSelected ? "bg-primary" : "bg-border"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-6 bg-card border border-border rounded-2xl p-6 md:p-8 flex flex-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.number}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-1 flex-col gap-6"
              >
                <div className="relative min-h-56 flex-1 overflow-hidden rounded-xl border border-border bg-background">
                  <ProcessSchematic
                    mode={active.mode}
                    label={`Process diagram for step ${active.number}: ${active.title}`}
                  />
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs tabular-nums text-primary">
                    {active.number}
                  </span>
                  <div className="flex gap-1.5" aria-hidden="true">
                    {steps.map((step, i) => (
                      <span
                        key={step.number}
                        className={
                          i === activeIndex
                            ? "h-1 w-6 rounded-full bg-primary transition-all"
                            : "h-1 w-3 rounded-full bg-border transition-all"
                        }
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
