type Stat = {
    kind: "ssr" | "motion" | "ux" | "api" | "fast" | "live";
    big: string;
    label: string;
    title: string;
    text: string;
    tags: string[];
    goal: string;
    accent: string; // hex, used for glow + highlights
    span: string;
};

const stats: Stat[] = [
    {
        kind: "ssr",
        big: "SSR",
        label: "01 / RENDERING",
        title: "Fast first paint",
        text: "Server rendering, streaming and smart caching, so pages show up before the JavaScript finishes loading.",
        tags: ["Next.js", "Streaming", "Caching"],
        goal: "UNDER 2.5s LCP",
        accent: "#ddf35b",
        span: "lg:col-span-4",
    },
    {
        kind: "ux",
        big: "UX",
        label: "02 / DESIGN",
        title: "Clear, modern UI",
        text: "Strong hierarchy, accessible contrast and thumb-friendly layouts.",
        tags: ["Accessibility", "Responsive"],
        goal: "EASY ON FIRST USE",
        accent: "#a9e6ff",
        span: "lg:col-span-2",
    },
    {
        kind: "motion",
        big: "Motion",
        label: "03 / ANIMATION",
        title: "Motion with purpose",
        text: "Animation that guides attention and never blocks it. Reduced-motion is always respected.",
        tags: ["Framer Motion", "GSAP","CSS"],
        goal: "SMOOTH 60 FPS",
        accent: "#ff4d9d",
        span: "lg:col-span-2",
    },
    {
        kind: "api",
        big: "API",
        label: "04 / BACKEND",
        title: "Reliable by design",
        text: "Typed APIs, a relational data model and rate limiting, with Redis caching the hot paths.",
        tags: ["Node.js", "Postgres", "Drizzle", "Redis", "Arcjet"],
        goal: "SECURE · TYPED · CACHED",
        accent: "#6a45ff",
        span: "lg:col-span-4",
    },
    {
        kind: "fast",
        big: "Fast",
        label: "05 / PERFORMANCE",
        title: "Built to stay quick",
        text: "Lean bundles, optimised images and fonts, and data fetched close to where it's used.",
        tags: ["Lazy loading", "Images", "Edge"],
        goal: "LIGHT BUNDLES",
        accent: "#ddf35b",
        span: "lg:col-span-3",
    },
    {
        kind: "live",
        big: "Live",
        label: "06 / REAL-TIME",
        title: "Live where it matters",
        text: "WebSockets, background jobs and caching for apps that need to feel instant.",
        tags: ["WebSocket", "Redis", "Postgres"],
        goal: "UPDATES WITHOUT REFRESH",
        accent: "#ff4d9d",
        span: "lg:col-span-3",
    },
];

/* ---------- small abstract visuals ---------- */

function Visual({ kind, accent }: { kind: Stat["kind"]; accent: string }) {
    switch (kind) {
        case "ssr":
            return (
                <div className="space-y-2 font-mono text-[10px] text-card/95">
                    {[
                        ["HTML", 0, 22],
                        ["CSS", 18, 14],
                        ["JS", 30, 42],
                        ["HYDRATE", 66, 20],
                    ].map(([name, left, width]) => (
                        <div key={name} className="flex items-center gap-3">
                            <span className="w-14 shrink-0">{name}</span>
                            <div className="relative h-1.5 flex-1 rounded-full bg-card/10">
                <span
                    className="absolute h-full rounded-full"
                    style={{ left: `${left}%`, width: `${width}%`, background: accent }}
                />
                            </div>
                        </div>
                    ))}
                    <div className="flex items-center gap-3">
                        <span className="w-14 shrink-0">PAINT</span>
                        <div className="relative h-4 flex-1">
                            <span className="absolute left-[22%] top-0 h-full border-l border-dashed" style={{ borderColor: accent }} />
                            <span className="absolute left-[24%] top-0 text-[9px]" style={{ color: accent }}>
                first paint
              </span>
                        </div>
                    </div>
                </div>
            );

        case "motion":
            return (
                <svg viewBox="0 0 200 80" className="h-24 w-full overflow-visible">
                    <path d="M5 70 C60 70 60 10 195 10" fill="none" stroke={accent} strokeOpacity=".5" strokeWidth="1.5" strokeDasharray="3 5" />
                    <path d="M5 75H195M5 75V5" stroke="#fffbf520" fill="none" />
                    <circle r="5" fill={accent}>
                        <animateMotion
                            dur="2.4s"
                            repeatCount="indefinite"
                            path="M5 70 C60 70 60 10 195 10"
                            calcMode="spline"
                            keyTimes="0;1"
                            keySplines=".4 0 .2 1"
                        />
                    </circle>
                </svg>
            );

        case "ux":
            return (
                <div className="flex items-end gap-3">
                    <div className="grid grid-cols-3 gap-1.5">
                        {Array.from({ length: 9 }).map((_, i) => (
                            <span
                                key={i}
                                className="size-5 rounded-md border border-card/15"
                                style={i === 4 ? { background: accent, borderColor: accent } : undefined}
                            />
                        ))}
                    </div>
                    <div className="space-y-1.5 font-mono text-[10px]">
            <span className="block rounded border px-1.5 py-0.5" style={{ borderColor: accent, color: accent }}>
              AA contrast
            </span>
                        <span className="block rounded border border-card/20 px-1.5 py-0.5 text-card/60">44px targets</span>
                    </div>
                </div>
            );

        case "api": {
            const nodes = [
                { x: 34, label: "CLIENT" },
                { x: 112, label: "ARCJET" },
                { x: 190, label: "REDIS" },
                { x: 268, label: "POSTGRES" },
            ];
            const logs = [
                ["GET", "/listings", "200 · cached"],
                ["POST", "/auth/login", "429 · rate limited"],
                ["GET", "/bills/:id", "200 · db"],
            ];

            return (
                <div className="space-y-3 px-3 font-mono text-[11px]">
                    <style>{`
                @keyframes apiRow {
                    0%, 4%   { opacity: .3; transform: translateX(-4px); }
                    10%, 30% { opacity: 1;  transform: translateX(0); }
                    40%, 100% { opacity: .3; transform: translateX(0); }
                }
                .api-row { animation: apiRow 6s ease-in-out infinite; }
                @media (prefers-reduced-motion: reduce) {
                    .api-row { animation: none; opacity: 1; }
                    .api-packet { display: none; }
                }
            `}</style>

                    <svg viewBox="0 0 302 78" className="h-20 w-full overflow-visible">
                        {/* rail */}
                        <line x1="34" y1="34" x2="268" y2="34" stroke="#fffbf520" strokeWidth="1.5" />
                        <line x1="34" y1="34" x2="268" y2="34" stroke={accent} strokeOpacity=".35" strokeWidth="1.5" strokeDasharray="3 5" />

                        {/* nodes */}
                        {nodes.map((n) => (
                            <g key={n.label}>
                                <circle cx={n.x} cy="34" r="9" fill="#161617" stroke={accent} strokeOpacity=".7" />
                                <circle cx={n.x} cy="34" r="3" fill={accent} />
                                <text x={n.x} y="64" textAnchor="middle" fontSize="8" fill="#fffbf5" fillOpacity=".55">
                                    {n.label}
                                </text>
                            </g>
                        ))}

                        {/* pulse ring on the cache node */}
                        <circle cx="190" cy="34" r="9" fill="none" stroke={accent}>
                            <animate attributeName="r" values="9;18" dur="3s" repeatCount="indefinite" />
                            <animate attributeName="opacity" values=".7;0" dur="3s" repeatCount="indefinite" />
                        </circle>

                        {/* packet A: cache hit, goes to Redis and returns */}
                        <circle className="api-packet" r="4" cy="0" fill={accent}>
                            <animateMotion
                                dur="3s"
                                repeatCount="indefinite"
                                path="M34 34 L190 34"
                                keyPoints="0;1;1;0"
                                keyTimes="0;.4;.5;1"
                                calcMode="linear"
                            />
                        </circle>

                        {/* packet B: full trip to Postgres and back */}
                        <circle className="api-packet" r="4" fill="#ffffff">
                            <animateMotion
                                dur="4.5s"
                                begin="1.2s"
                                repeatCount="indefinite"
                                path="M34 34 L268 34"
                                keyPoints="0;1;1;0"
                                keyTimes="0;.45;.55;1"
                                calcMode="linear"
                            />
                        </circle>

                        {/* packet C: rate limited, bounces off Arcjet */}
                        <circle className="api-packet" r="4" fill="#ff5d5d">
                            <animateMotion
                                dur="2.2s"
                                begin=".6s"
                                repeatCount="indefinite"
                                path="M34 34 L112 34"
                                keyPoints="0;1;0;0"
                                keyTimes="0;.35;.7;1"
                                calcMode="linear"
                            />
                        </circle>
                    </svg>

                    {/* live request log */}
                    <div className="space-y-1.5">
                        {logs.map(([method, path, status], i) => (
                            <div
                                key={path}
                                className="api-row flex items-center gap-3 text-card/70"
                                style={{ animationDelay: `${i * 2}s` }}
                            >
                        <span className="w-10 font-semibold" style={{ color: accent }}>
                            {method}
                        </span>
                                <span className="flex-1 truncate">{path}</span>
                                <span className={status.startsWith("429") ? "text-[#ff5d5d]" : "text-card/45"}>
                            {status}
                        </span>
                            </div>
                        ))}
                    </div>
                </div>
            );
        }

        case "fast":
            return (
                <div className="space-y-2 font-mono text-[10px] text-card/95">
                    <div className="flex h-3 overflow-hidden rounded-full bg-card/10">
                        <span className="w-[30%]" style={{ background: accent }} />
                        <span className="w-[18%] bg-card/35" />
                        <span className="w-[52%] bg-card/10" />
                    </div>
                    <div className="flex justify-between">
                        <span style={{ color: accent }}>initial</span>
                        <span>route chunk</span>
                        <span>lazy-loaded</span>
                    </div>
                </div>
            );

        case "live":
            return (
                <div className="flex items-center gap-4">
          <span className="relative flex size-3">
            <span className="absolute inline-flex size-full animate-ping rounded-full opacity-70" style={{ background: accent }} />
            <span className="relative inline-flex size-3 rounded-full" style={{ background: accent }} />
          </span>
                    <svg viewBox="0 0 160 40" className="h-10 flex-1">
                        <path
                            d="M0 28 L18 24 L34 30 L52 14 L70 20 L88 8 L106 18 L124 10 L142 16 L160 6"
                            fill="none"
                            stroke={accent}
                            strokeWidth="1.8"
                            strokeLinejoin="round"
                            strokeLinecap="round"
                        />
                    </svg>
                </div>
            );
    }
}

/* ---------- section ---------- */

const Stats = () => {
    return (
        <section id="stats" className="mx-auto max-w-7xl px-6 pb-24 pt-24 md:pt-32">
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                <div>
          <span className="inline-block rounded-full border-2 border-card bg-foreground px-4 py-1.5 text-sm font-bold shadow-[2px_2px_0_#ff4d9d]">
            ✳ UNDER THE HOOD
          </span>
                    <h2 className="mt-6 text-h2">
                        Build notes
                        <br />
                        for nerds and{" "}
                        <span className="mt-2 inline-block -rotate-2 rounded-2xl border-2 border-foreground bg-lime px-4 py-1 text-foreground shadow-[6px_6px_0_#ff4d9d]">
              enthusiasts
            </span>
                    </h2>
                </div>
                <p className="max-w-sm text-base text-card/70">
                    The principles behind every product I ship, from the first request to
                    the last animation frame.
                </p>
            </div>

            <div className="mt-14 grid gap-1 md:grid-cols-2 lg:grid-cols-6">
                {stats.map((s) => (
                    <article
                        key={s.title}
                        className={`${s.span} group relative flex min-h-72 flex-col overflow-hidden rounded-[35px] border border-card/10 bg-[#161617] p-6 shadow-[inset_0_1px_0_#ffffff14] transition-colors duration-300`}
                        style={{ "--accent": s.accent } as React.CSSProperties}
                    >
                        {/* glow */}
                        <div
                            aria-hidden
                            className="pointer-events-none absolute -right-20 -top-24 size-64 rounded-full opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-45"
                            style={{ background: s.accent }}
                        />

                        <div className="relative flex items-center justify-between font-mono text-[11px] text-card/50">
                            <span>{s.label}</span>
                            <span
                                className="rounded-full border px-2.5 py-1 text-[10px] font-semibold"
                                style={{ borderColor: `${s.accent}66`, color: s.accent }}
                            >
                GOAL · {s.goal}
              </span>
                        </div>

                        <p
                            className="relative mt-8 text-3xl font-black leading-none tracking-[-0.07em] text-transparent md:text-5xl"
                            style={{ WebkitTextStroke: `1.5px ${s.accent}` }}
                        >
                            {s.big}
                        </p>

                        <div className="relative mt-6">
                            <Visual kind={s.kind} accent={s.accent} />
                        </div>

                        <div className="relative mt-auto pt-8">
                            <h3 className="text-xl font-bold tracking-tight">{s.title}</h3>
                            <p className="mt-2 max-w-md text-sm text-card/60">{s.text}</p>
                            <div className="mt-4 flex flex-wrap gap-2">
                                {s.tags.map((t) => (
                                    <span key={t} className="rounded-md bg-card/[0.06] px-2 py-1 font-mono text-[11px] text-card/75">
                    {t}
                  </span>
                                ))}
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
};

export default Stats;