"use client";

import { useEffect, useRef, useState } from "react";

const clamp = (v: number) => Math.max(0, Math.min(1, v));

const DESKTOP_ROUTE =
    "M140 0 L140 125 C140 250 860 250 860 375 S140 500 140 625 S860 750 860 875 L860 1000";
const COMPACT_ROUTE =
    "M40 0 C40 70 26 85 40 125 S53 250 40 375 S26 500 40 625 S53 750 40 875 S40 970 40 1000";

const dotColors = ["#ddf35b", "#ff4d9d", "#a9e6ff", "#6a45ff"];
const items = [
    {
        kind: "strategy",
        label: "DISCOVER",
        title: "Product thinking",
        tagline: "Build the right thing before building it right.",
        tags: ["Discovery", "Planning", "Scoping"],
        color: "bg-pink",
    },
    {
        kind: "ui",
        label: "BUILD",
        title: "Interface",
        tagline: "Fast, clean screens that match the design down to the pixel.",
        tags: ["Next.js", "React Native", "Tailwind"],
        color: "bg-lime",
    },
    {
        kind: "data",
        label: "CONNECT",
        title: "Backend & data",
        tagline: "APIs and real-time features that hold up under real use.",
        tags: ["Node.js", "Postgres", "Redis"],
        color: "bg-sky",
    },
    {
        kind: "ship",
        label: "LAUNCH",
        title: "Ship it",
        tagline: "Deployed, secured and maintained after launch day.",
        tags: ["Deployment", "Real-time", "Security"],
        color: "bg-pink",
    },
];

/* ---------- scroll-driven route ---------- */

function useScrollRoute(root: React.RefObject<HTMLDivElement | null>, compact: boolean) {
    const line = useRef<SVGPathElement>(null);
    const [p, setP] = useState(0);

    useEffect(() => {
        const el = root.current!;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setP(1);
            return;
        }

        let raf = 0;
        let current = 0;
        let target = 0;
        let last = 0;

        const tick = (now: number) => {
            raf = 0;
            const dt = last ? Math.min(48, now - last) : 16;
            last = now;
            current += (target - current) * (1 - Math.exp(-dt / 155));
            if (Math.abs(target - current) < 0.0008) current = target;
            setP(current);
            if (current !== target) raf = requestAnimationFrame(tick);
            else last = 0;
        };

        const measure = () => {
            const r = el.getBoundingClientRect();
            const y = clamp((window.innerHeight * 0.66 - r.top) / Math.max(1, r.height)) * 1000;
            const path = line.current;
            if (path) {
                // find how far along the route the scroll line has reached
                const len = path.getTotalLength();
                let lo = 0;
                let hi = len;
                for (let i = 0; i < 22; i++) {
                    const mid = (lo + hi) / 2;
                    if (path.getPointAtLength(mid).y < y) lo = mid;
                    else hi = mid;
                }
                target = y >= 999 ? 1 : y <= 0 ? 0 : (lo + hi) / (2 * len);
            }
            if (!raf) {
                last = 0;
                raf = requestAnimationFrame(tick);
            }
        };

        measure();
        window.addEventListener("scroll", measure, { passive: true });
        window.addEventListener("resize", measure, { passive: true });
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("scroll", measure);
            window.removeEventListener("resize", measure);
        };
    }, [root, compact]);

    const point =
        line.current && p > 0
            ? line.current.getPointAtLength(line.current.getTotalLength() * p)
            : { x: compact ? 40 : 140, y: 0 };

    return { line, p, point };
}

/* ---------- illustrations ---------- */

const S = { strokeWidth: 2.4, strokeLinejoin: "round" as const };
const ink = "stroke-foreground";

function Cursor({ x, y, fill, hover }: { x: number; y: number; fill: string; hover: string }) {
    return (
        <g className={`transition-transform duration-500 ease-out ${hover}`}>
            <g transform={`translate(${x} ${y})`}>
                <path
                    d="M0 0 L24 18 L13 19 L8 30 Z"
                    className={`${fill} ${ink}`}
                    strokeWidth="2"
                    strokeLinejoin="round"
                />
            </g>
        </g>
    );
}

function Scene({ kind }: { kind: string }) {
    return (
        <svg viewBox="0 0 440 166" className="h-full w-full max-w-[440px] overflow-visible">
            {kind === "strategy" && (
                <>
                    <path
                        d="M76 86H160M217 86L285 39M217 86L285 132"
                        fill="none"
                        className={ink}
                        strokeWidth="2.5"
                        strokeDasharray="5 5"
                    />
                    <rect x="28" y="54" width="112" height="64" rx="12" className="fill-foreground" />
                    <rect x="24" y="50" width="112" height="64" rx="12" className={`fill-card ${ink}`} {...S} />
                    <text x="80" y="76" textAnchor="middle" fontSize="11" fontWeight="800" className="fill-foreground">
                        DISCOVER
                    </text>
                    <path d="M47 88H110M47 98H88" className={ink} strokeWidth="2" />
                    <circle cx="190" cy="86" r="30" className={`fill-primary transition-all duration-300 group-hover:[r:34px] ${ink}`} {...S} />
                    <path d="M179 86L187 94L202 77" fill="none" className={ink} strokeWidth="3" />
                    <rect x="277" y="16" width="135" height="48" rx="10" className={`fill-lime ${ink}`} {...S} />
                    <rect x="277" y="108" width="135" height="42" rx="10" className={`fill-sky ${ink}`} {...S} />
                    <text x="344" y="44" textAnchor="middle" fontSize="12" fontWeight="800" className="fill-foreground">
                        USER NEEDS
                    </text>
                    <text x="344" y="133" textAnchor="middle" fontSize="12" fontWeight="800" className="fill-foreground">
                        CLEAR DIRECTION
                    </text>
                    <Cursor x={205} y={98} fill="fill-purple" hover="group-hover:translate-x-[95px] group-hover:-translate-y-[33px]" />
                </>
            )}

            {kind === "ui" && (
                <>
                    <rect x="92" y="18" width="256" height="132" rx="13" className="fill-foreground" />
                    <rect x="86" y="12" width="256" height="132" rx="13" className={`fill-card ${ink}`} {...S} />
                    <path d="M86 40H342M150 40V144" className={ink} strokeWidth="2" />
                    <circle cx="100" cy="26" r="3.8" className="fill-primary" />
                    <circle cx="113" cy="26" r="3.8" className="fill-lime" />
                    <circle cx="126" cy="26" r="3.8" className="fill-sky" />
                    <path d="M100 56H135M100 69H127M100 82H132" className={ink} strokeWidth="3" strokeLinecap="round" />
                    <rect x="164" y="50" width="164" height="47" rx="7" className="fill-purple" />
                    <text x="178" y="79" fontSize="16" fontWeight="800" className="fill-card">
                        Make it clear.
                    </text>
                    <rect x="164" y="108" width="75" height="23" rx="5" className="fill-primary" />
                    <rect x="246" y="108" width="82" height="23" rx="5" className="fill-lime" />
                    <rect x="159" y="45" width="174" height="57" fill="none" className="stroke-primary" strokeWidth="1.5" />
                    {[[159, 45], [333, 45], [159, 102], [333, 102]].map(([x, y]) => (
                        <rect key={`${x}-${y}`} x={x - 4} y={y - 4} width="8" height="8" className={`fill-card ${ink}`} strokeWidth="1.8" />
                    ))}
                    <Cursor x={320} y={98} fill="fill-lime" hover="group-hover:-translate-x-[82px] group-hover:-translate-y-[33px]" />
                </>
            )}

            {kind === "data" && (
                <>
                    <rect x="52" y="24" width="94" height="125" rx="16" className={`fill-card ${ink}`} {...S} />
                    <rect x="62" y="39" width="74" height="83" rx="8" className={`fill-sky ${ink}`} {...S} />
                    <text x="99" y="91" textAnchor="middle" fontSize="30" fontWeight="800" className="fill-purple">
                        {"{ }"}
                    </text>
                    <path d="M147 83C205 15 226 150 294 83" fill="none" className={ink} strokeWidth="2" strokeDasharray="5 5" />
                    <circle cx="205" cy="79" r="9" className={`fill-primary transition-all duration-500 group-hover:translate-x-[41px] group-hover:translate-y-[23px] ${ink}`} {...S} />
                    <rect x="290" y="24" width="94" height="125" rx="16" className={`fill-card ${ink}`} {...S} />
                    <rect x="300" y="39" width="74" height="83" rx="8" className={`fill-lime ${ink}`} {...S} />
                    <path d="M320 83L332 95L354 65" fill="none" className={ink} strokeWidth="5" strokeLinecap="round" />
                    <Cursor x={136} y={115} fill="fill-primary" hover="group-hover:translate-x-[199px] group-hover:-translate-y-[15px]" />
                </>
            )}

            {kind === "ship" && (
                <>
                    <rect x="62" y="19" width="316" height="132" rx="14" className="fill-foreground" />
                    <rect x="55" y="12" width="316" height="132" rx="14" className={`fill-card ${ink}`} {...S} />
                    <path d="M55 40H371" className={ink} strokeWidth="2" />
                    <circle cx="70" cy="26" r="4" className="fill-primary" />
                    <circle cx="84" cy="26" r="4" className="fill-lime" />
                    <circle cx="98" cy="26" r="4" className="fill-sky" />
                    <text x="210" y="29" textAnchor="middle" fontSize="10" fontFamily="monospace" className="fill-foreground">
                        production
                    </text>
                    <rect x="68" y="51" width="154" height="79" rx="6" className="fill-foreground" />
                    <path
                        d="M100 71L85 84L100 97M188 71L203 84L188 97M149 65L133 105"
                        fill="none"
                        className="stroke-lime"
                        strokeWidth="3"
                        strokeLinecap="round"
                    />
                    <rect x="234" y="51" width="122" height="79" rx="6" className="fill-primary" />
                    <rect x="245" y="61" width="100" height="14" rx="4" className="fill-card" />
                    <rect x="245" y="83" width="42" height="35" rx="5" className="fill-purple" />
                    <rect x="293" y="83" width="52" height="35" rx="5" className="fill-lime" />
                    <Cursor x={350} y={115} fill="fill-sky" hover="group-hover:-translate-x-[70px] group-hover:-translate-y-[50px]" />
                </>
            )}
        </svg>
    );
}

/* ---------- card ---------- */

function Card({ item, index }: { item: (typeof items)[number]; index: number }) {
    const ref = useRef<HTMLElement>(null);
    const [seen, setSeen] = useState(false);

    useEffect(() => {
        const io = new IntersectionObserver(
            ([e]) => {
                if (e.isIntersecting) {
                    setSeen(true);
                    io.disconnect();
                }
            },
            { threshold: 0.2 }
        );
        io.observe(ref.current!);
        return () => io.disconnect();
    }, []);

    return (
        <article
            ref={ref}
            className={`group flex w-full max-w-4xl flex-col items-center gap-6 transition-all duration-700 md:flex-row md:gap-8 ${
                index % 2 ? "md:flex-row-reverse" : ""
            } ${seen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
        >
            {/* illustration card */}
            <div
                className={`${item.color} flex min-h-44 w-full max-w-sm shrink-0 items-center justify-center rounded-3xl border-2 border-foreground bg-[radial-gradient(#0f0f0f24_1px,transparent_1px)] bg-[size:17px_17px] p-4 shadow-[6px_6px_0_#0f0f0f] transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-[-1deg] md:w-[360px]`}
            >
                <Scene kind={item.kind} />
            </div>

            {/* text */}
            <div className="w-full">
                <div className="flex items-center gap-3">
          <span className="grid h-8 min-w-12 place-items-center rounded-full bg-foreground px-3 font-mono text-xs font-bold text-card">
            {String(index + 1).padStart(2, "0")}
          </span>
                    <span className="font-mono text-xs font-semibold tracking-wide">{item.label}</span>
                </div>

                <h3 className="mt-4 text-h3 font-black">{item.title}</h3>

                <p className="mt-4 -rotate-[0.6deg] rounded-2xl border-2 border-foreground bg-card px-5 py-3 text-lg shadow-[3px_4px_0_#ff4d9d]">
                    {item.tagline}
                </p>

                <p className="mt-3 w-fit rounded-lg border-2 border-foreground bg-card px-4 py-2 text-sm font-bold shadow-[3px_3px_0_#0f0f0f]">
                    {item.tags.join(" · ")}
                </p>
            </div>
        </article>
    );
}

/* ---------- section ---------- */

export default function Expertise() {
    const root = useRef<HTMLDivElement>(null);
    const [compact, setCompact] = useState(false);

    useEffect(() => {
        const ro = new ResizeObserver(() => setCompact(root.current!.clientWidth < 768));
        ro.observe(root.current!);
        return () => ro.disconnect();
    }, []);

    const { line, p, point } = useScrollRoute(root, compact);
    const route = compact ? COMPACT_ROUTE : DESKTOP_ROUTE;

    return (
        <section id="expertise" className="max-w-7xl mx-auto px-6 py-24">
            <div className="flex flex-col md:flex-row md:items-center gap-4 md:justify-between md:gap-0">
                <div className="">
                     <span className="inline-block rounded-full border-2 border-foreground bg-card px-4 py-1.5 text-sm font-bold shadow-[2px_2px_0_#ff4d9d]">
        ✳ EXPERTISE
      </span>
                    <h2 className="mt-6 text-h2">
                        From idea to
                        <br />
                        <span className="mt-2 inline-block -rotate-2 rounded-2xl border-2 border-foreground bg-lime px-4 py-1 shadow-[6px_6px_0_#ff4d9d]">
          shipped.
        </span>
                    </h2>

                </div>

                <p className={'max-w-sm'}>From the first question to the final interaction, I connect design thinking with hands-on execution.</p>
            </div>


            <div ref={root} className="relative mt-20">
                {/* route */}
                <div aria-hidden className="pointer-events-none absolute inset-0">
                    <svg
                        viewBox="0 0 1000 1000"
                        preserveAspectRatio="none"
                        className="absolute inset-0 size-full overflow-visible"
                    >
                        <path
                            d={route}
                            fill="none"
                            className="stroke-foreground"
                            strokeWidth={compact ? 5 : 12}
                            opacity=".075"
                            strokeLinecap="round"
                            vectorEffect="non-scaling-stroke"
                        />
                        <path
                            d={route}
                            fill="none"
                            className="stroke-foreground"
                            strokeWidth="1.5"
                            strokeDasharray="3 8"
                            opacity=".22"
                            vectorEffect="non-scaling-stroke"
                        />
                        <path
                            ref={line}
                            d={route}
                            fill="none"
                            className="stroke-primary"
                            strokeWidth={compact ? 4 : 9}
                            strokeLinecap="round"
                            pathLength={1}
                            strokeDasharray={p >= 0.999 ? "none" : "1 1"}
                            strokeDashoffset={1 - p}
                            vectorEffect="non-scaling-stroke"
                        />
                    </svg>

                    {[125, 375, 625, 875].map((y, i) => {
                        const reached = point.y >= y;
                        return (
                            <span
                                key={y}
                                className="absolute size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-foreground transition-all duration-300 max-md:size-3"
                                style={{
                                    left: `${compact ? 4 : i % 2 ? 86 : 14}%`,
                                    top: `${y / 10}%`,
                                    background: dotColors[i],
                                    opacity: reached ? 1 : 0.45,
                                    transform: `translate(-50%, -50%) scale(${reached ? 1 : 0.65})`,
                                }}
                            />
                        );
                    })}

                    {p > 0 && p < 0.999 && (
                        <div
                            className="absolute flex items-start gap-1 drop-shadow-[2px_2px_0_rgba(15,15,15,0.18)]"
                            style={{ left: `${point.x / 10}%`, top: `${point.y / 10}%`, transform: "translate(-2px,-2px)" }}
                        >
                            <svg width={compact ? 23 : 32} height={compact ? 26 : 36} viewBox="0 0 31 36">
                                <path
                                    d="M3 2L28 22L16 23L11 34L3 2Z"
                                    className="fill-lime stroke-foreground"
                                    strokeWidth="2"
                                    strokeLinejoin="round"
                                />
                            </svg>
                            {!compact && (
                                <span className="mt-5 whitespace-nowrap rounded border border-foreground bg-lime px-2 py-1 text-[11px] font-bold">
                  DEVELOPER
                </span>
                            )}
                        </div>
                    )}
                </div>

                {/* cards: four equal rows so each dot lines up with a card */}
                <div className="relative grid auto-rows-fr gap-8 md:gap-0">
                    {items.map((item, i) => (
                        <div
                            key={item.title}
                            className={`flex items-center py-6 max-md:pl-9 ${
                                i % 2 ? "md:justify-end md:pr-[20%]" : "md:justify-start md:pl-[20%]"
                            }`}
                        >
                            <Card item={item} index={i} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}