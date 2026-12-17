"use client";

import { useEffect, useRef, useState } from "react";

const BLOB =
    "M92 99 Q60 53 158 43 C320 10 457 49 564 32 C727 8 875 22 911 76 Q977 99 946 184 C923 222 969 287 866 311 C728 352 595 322 464 341 C302 362 155 339 98 289 C32 239 74 192 62 150 Q53 112 92 99Z";

const skills = [
    ["✳ Next.js", "bg-lime -rotate-1"],
    ["◎ React Native", "bg-sky rotate-1"],
    ["✦ Node.js", "bg-pink -rotate-1"],
    ["↗ TypeScript", "bg-primary rotate-1"],
];

// 0 → 1 as progress moves from a to b, with smooth easing
const step = (p: number, a: number, b: number) => {
    const x = Math.max(0, Math.min(1, (p - a) / (b - a)));
    return x * x * (3 - 2 * x);
};


function Cursor({ label, color, x, y }: { label: string; color: string; x: number; y: number }) {
    return (
        <div
            aria-hidden
            className="pointer-events-none absolute z-20 flex items-start"
            style={{ left: `${x}%`, top: `${y}%` }}
        >
            <svg width="27" height="31" viewBox="0 0 31 36">
                <path d="M3 2L28 22L16 23L11 34L3 2Z" fill={color} stroke="#0f0f0f" strokeWidth="2" />
            </svg>
            <span
                className="mt-5 rounded border border-foreground px-2 py-1 text-[10px] font-bold"
                style={{ background: color }}
            >
        {label}
      </span>
        </div>
    );
}

export default function AboutStudio() {
    const root = useRef<HTMLDivElement>(null);
    const path = useRef<SVGPathElement>(null);
    const [{ p, x, y }, setFrame] = useState({ p: 0, x: 9, y: 27 });
    const [width, setWidth] = useState(1120);
    const finish = step(p, 0.91, 1);

    useEffect(() => {
        const el = root.current!;
        const resize = new ResizeObserver(() => setWidth(el.clientWidth));
        resize.observe(el);

        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let raf = 0;
        let start = 0;

        const tick = (now: number) => {
            start ||= now;
            const p = reduced ? 1 : Math.min(1, (now - start) / 5800);
            const line = path.current!;
            const pt = line.getPointAtLength(line.getTotalLength() * step(p, 0.055, 0.25));
            setFrame({ p, x: pt.x / 10, y: pt.y / 3.7 });
            if (p < 1) raf = requestAnimationFrame(tick);
        };

        const seen = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                raf = requestAnimationFrame(tick);
                seen.disconnect();
            },
            { threshold: 0.3 }
        );
        seen.observe(el);

        return () => {
            cancelAnimationFrame(raf);
            seen.disconnect();
            resize.disconnect();
        };
    }, []);

    const draw = step(p, 0.055, 0.25);
    const fill = step(p, 0.25, 0.34);
    const select = step(p, 0.34, 0.47);
    const text = step(p, 0.47, 0.54);
    const grow = step(p, 0.56, 0.69);
    const bold = step(p, 0.7, 0.82);
    const color = step(p, 0.83, 0.93);

    const size = Math.max(24, Math.min(58, width * 0.06)) * (0.7 + 0.3 * grow);
    const weight = Math.round(400 + 450 * bold);
    const stage =
        p < 0.34 ? "Canvas" : p < 0.56 ? "Select text" : p < 0.7 ? "Size"
            : p < 0.83 ? "Weight" : p < 0.94 ? "Color" : "Ready";

    const rows = [
        ["Typeface", "Inter"],
        ["Size", `${Math.round(size)} px`],
        ["Weight", `${weight}`],
        ["Leading", `${Math.round(123 - 15 * grow)}%`],
        ["Tracking", `${(-1.5 - 4.5 * bold).toFixed(1)}%`],
        ["Color", p < 0.83 ? "None" : "Lime"],
    ];

    return (
        <section id={'about'} className="max-w-7xl px-4 py-10 mx-auto space-y-10">
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                <div>
    <span className="inline-block rounded-full border-2 border-foreground bg-card px-4 py-1.5 text-sm font-bold shadow-[2px_2px_0_#ff4d9d]">
      ✳ ABOUT ME
    </span>

                    <h2 className="mt-6 text-h2">
                        A little curiosity.
                        <br />
                        A lot of{" "}
                        <span className="mt-2 inline-block -rotate-2 rounded-2xl border-2 border-foreground bg-lime px-4 py-1 shadow-[6px_6px_0_#ff4d9d]">
        shipping.
      </span>
                    </h2>

                    <span className={'text-gray-500'}>Scroll to bring some life in the design</span>
                </div>

                <div className="w-full shrink-0 rounded-2xl border-2 border-foreground bg-foreground p-3 font-mono text-[11px] text-card shadow-[4px_4px_0_#ff4d9d] md:w-80">
                    <div className="mb-2 flex justify-between border-b border-white/20 pb-2">
      <span>
        <b className="text-primary">T</b> Type inspector
      </span>
                        <span className="rounded bg-lime px-2 font-bold text-foreground">{stage}</span>
                    </div>
                    <dl className="grid grid-cols-2 gap-1">
                        {rows.map(([name, value]) => (
                            <div
                                key={name}
                                className={`flex justify-between rounded-md px-2 py-1 ${stage === name ? "bg-lime text-foreground" : ""}`}
                            >
                                <dt className="opacity-70">{name}</dt>
                                <dd className="font-semibold">{value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>


            <div
                ref={root}
                className="relative overflow-hidden rounded-3xl border-2 border-foreground bg-background bg-[radial-gradient(#0f0f0f26_1px,transparent_1px)] bg-[size:22px_22px] shadow-[5px_5px_0_#ffc9e2]"
            >

                <div className="flex items-center justify-between border-b border-foreground bg-card px-4 py-3 font-mono text-xs">
                    <span className="font-semibold">● about.figjam</span>
                    <span className="rounded border border-foreground bg-lime px-2 py-1">01 / 01</span>
                </div>

                <ul className="flex flex-wrap justify-center gap-3 pt-5 px-4">
                    {skills.map(([name, style], i) => (
                        <li
                            key={name}
                            className={`${style} rounded-xl border-2 border-foreground px-3 py-2 text-sm font-bold shadow-[3px_3px_0_#0f0f0f]`}
                            style={{ opacity: step(p, 0.88 + i * 0.012, 0.95 + i * 0.012) }}
                        >
                            {name}
                        </li>
                    ))}
                </ul>

                <div className="relative isolate flex min-h-[320px] items-center justify-center px-8 py-16 md:min-h-[420px] md:px-24">
                    <svg
                        aria-hidden
                        viewBox="0 0 1000 370"
                        preserveAspectRatio="none"
                        className="absolute inset-0 -z-10 size-full overflow-visible"
                    >
                        <path d={BLOB} transform="translate(8 9)" className="fill-pink" opacity={fill} />
                        <path
                            ref={path}
                            d={BLOB}
                            pathLength={1}
                            strokeDasharray="1 1"
                            strokeDashoffset={1 - draw}
                            className="fill-card stroke-foreground"
                            strokeWidth="2"
                            fillOpacity={fill}
                            opacity={p > 0.05 ? 1 : 0}
                        />

                        <g
                            opacity={fill}
                            fill="none"
                            stroke="#6a45ff"
                            strokeWidth="1.6"
                            vectorEffect="non-scaling-stroke"
                        >
                            <path d="M28 80 C-5 18 99 8 120 32" strokeDasharray="5 7" />
                            <path d="M902 332 C984 358 1003 301 968 277" strokeDasharray="5 7" />
                        </g>
                        <g
                            opacity={fill * 0.75}
                            fill="none"
                            stroke="#0f0f0f"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                        >
                            <path d="M151 63q42 -10 77 -9 M774 310q32 -2 65 -12" strokeDasharray="2 5" />
                            <path d="M36 192l10 -4 M38 202l11 1 M947 119l10 -7 M949 129l12 -2" />
                        </g>
                        <g opacity={fill} fill="#0f0f0f">
                            <circle cx="93" cy="132" r="3" />
                            <circle cx="909" cy="219" r="3" />
                            <circle cx="925" cy="232" r="2" />
                            <circle cx="78" cy="147" r="2" />
                        </g>
                    </svg>

                    {[
                        { fill: "#ddf35b", pos: "left-[4%] top-[2%] md:left-[6%]", rotate: -12 },
                        { fill: "#ff4d9d", pos: "left-[85%] top-[78%] md:left-[86%]", rotate: 12 },
                    ].map((star, i) => {
                        const v = step(p, 0.25 + i * 0.035, 0.42 + i * 0.035);
                        return (
                            <svg
                                key={i}
                                aria-hidden
                                viewBox="0 0 64 64"
                                className={`pointer-events-none absolute size-10 overflow-visible md:size-[74px] ${star.pos}`}
                                style={{
                                    opacity: v,
                                    transform: `rotate(${star.rotate}deg) scale(${0.65 + 0.35 * v})`,
                                }}
                            >
                                <path
                                    d="M32 3 L40 22 L61 24 L45 38 L49 59 L32 48 L15 59 L19 38 L3 24 L24 22 Z"
                                    fill={star.fill}
                                    stroke="#0f0f0f"
                                    strokeWidth="1.8"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        );
                    })}

                    <div
                        aria-hidden
                        className="absolute right-[8%] top-[6%] z-10 rotate-[4deg] rounded-md border-[1.5px] border-foreground bg-sky px-3 py-2 font-mono text-[10px] font-semibold shadow-[2px_3px_0_#0f0f0f] max-sm:hidden"
                        style={{ opacity: finish }}
                    >
                        IDEA → EXPERIENCE
                    </div>
                    <div
                        aria-hidden
                        className="absolute bottom-[5%] left-[6%] z-10 -rotate-[5deg] rounded-md border-[1.5px] border-foreground bg-lime px-3 py-1.5 font-mono text-[10px] font-semibold shadow-[2px_3px_0_#0f0f0f] max-sm:hidden"
                        style={{ opacity: finish }}
                    >
                        ✳ SHIP IT
                    </div>

                    {p > 0.02 && p < 0.34 && <Cursor label="DRAW" color="#6a45ff" x={x} y={y} />}

                    <div className="relative w-full max-w-4xl p-3 text-center">
                        <h3
                            style={{
                                opacity: text,
                                fontSize: size,
                                fontWeight: weight,
                                lineHeight: 1.23 - 0.15 * grow,
                                letterSpacing: `${-0.015 - 0.045 * bold}em`,
                            }}
                        >
                            I’m Emmanuel. I turn real problems into products that{" "}
                            <span
                                className="rounded px-1"
                                style={{ background: `rgb(221 243 91 / ${color})` }}
                            >
              people use.
            </span>
                        </h3>

                        {p >= 0.34 && p < 0.95 && (
                            <div
                                aria-hidden
                                className="absolute inset-0 origin-top-left border-2 border-primary"
                                style={{ transform: `scale(${select})` }}
                            />
                        )}
                        {p >= 0.34 && p < 0.56 && (
                            <Cursor label="TYPE" color="#ff4d9d" x={select * 100} y={select * 100} />
                        )}
                    </div>
                </div>

                <div className="flex items-center justify-center gap-2 border-t border-foreground bg-card py-3 font-mono text-[10px]">
                    {p >= 0.9 ? "COMPOSITION READY" : "BUILDING COMPOSITION"}
                    <span className="h-1 w-16 overflow-hidden rounded-full bg-pink">
          <span className="block h-full bg-foreground" style={{ width: `${p * 100}%` }} />
        </span>
                    {Math.round(p * 100)}%
                </div>
            </div>
        </section>
    );
}