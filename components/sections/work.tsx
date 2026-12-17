"use client";

import { useRef } from "react";
import Image from "next/image";
import type { IconType } from "react-icons";
import {
    SiReact,
    SiNodedotjs,
    SiRedis,
    SiPostgresql,
    SiDrizzle,
    SiNextdotjs,
} from "react-icons/si";

type Tag = { name: string; Icon?: IconType };

const projects: {
    name: string;
    year: string;
    category: string;
    blurb: string;
    tags: Tag[];
    image: string;
    url?: string;
}[] = [
    {
        name: "Settle In",
        year: "2026",
        category: "Real estate · Mobile app",
        blurb: "A mobile-first real estate social platform for Kenya.",
        tags: [
            { name: "React Native", Icon: SiReact },
            { name: "Node.js", Icon: SiNodedotjs },
            { name: "Redis", Icon: SiRedis },
            { name: "Postgres", Icon: SiPostgresql },
            { name: "Drizzle", Icon: SiDrizzle },
        ],
        image: "",
    },
    {
        name: "Uplynk",
        year: "2026",
        category: "ISP · Billing",
        blurb: "A billing application for ISPs to manage customers and payments.",
        tags: [
            { name: "Next.js", Icon: SiNextdotjs },
            { name: "Redis", Icon: SiRedis },
            { name: "Postgres", Icon: SiPostgresql },
            { name: "Drizzle", Icon: SiDrizzle },
            { name: "WebSocket" },
        ],
        image: "",
    },
    {
        name: "Fruitfulness Travel",
        year: "2026",
        category: "Travel & tourism · Web",
        blurb: "Website for a safari travel business.",
        tags: [
            { name: "Next.js", Icon: SiNextdotjs },
            { name: "Node.js", Icon: SiNodedotjs },
            { name: "Arcjet" },
            { name: "Postgres", Icon: SiPostgresql },
            { name: "Drizzle", Icon: SiDrizzle },
        ],
        image: "",
        url: "https://fruitfulnesstravel.com/",
    },
];

const accents = ["#ff4d9d", "#ddf35b", "#a9e6ff", "#6a45ff"];

const outline = "[-webkit-text-stroke:1px_#fffbf54d]";

function Star({ color, className }: { color: string; className: string }) {
    return (
        <svg
            aria-hidden
            viewBox="0 0 64 64"
            fill="none"
            stroke={color}
            strokeWidth="1.2"
            className={`pointer-events-none absolute size-12 ${className}`}
        >
            <path d="M32 3 39 23 61 32 39 40 32 61 24 40 3 32 24 23Z" />
            <path d="M32 19V45M19 32H45" />
        </svg>
    );
}

export default function Work() {
    const spot = useRef<HTMLDivElement>(null);

    const move = (e: React.PointerEvent<HTMLElement>) => {
        if (e.pointerType === "touch" || !spot.current) return;
        const b = e.currentTarget.getBoundingClientRect();
        spot.current.style.transform = `translate3d(${e.clientX - b.left}px, ${e.clientY - b.top}px, 0) translate(-50%, -50%)`;
        spot.current.style.opacity = "1";
    };

    const leave = () => {
        if (spot.current) spot.current.style.opacity = "0";
    };

    return (
        <section
            id="work"
            onPointerMove={move}
            onPointerLeave={leave}
            className="relative mt-24 overflow-clip rounded-t-[38px] bg-foreground text-card [container-type:inline-size]"
            style={{
                backgroundImage: [
                    "radial-gradient(ellipse 75% 340px at 7% 2%, #ff4d9d24, transparent 95%)",
                    "radial-gradient(ellipse 48% 500px at 100% 28%, #ddf35b12, transparent 85%)",
                    "radial-gradient(ellipse 55% 600px at 0% 61%, #a9e6ff1a, transparent 85%)",
                    "radial-gradient(ellipse 80% 450px at 95% 99%, #ff4d9d1c, transparent 90%)",
                    "radial-gradient(circle, #fffbf51c 0.9px, transparent 1px)",
                ].join(","),
                backgroundSize: "auto, auto, auto, auto, 24px 24px",
            }}
        >
            {/* cursor spotlight */}
            <div
                ref={spot}
                aria-hidden
                className="pointer-events-none absolute left-0 top-0 h-[min(540px,95cqw)] w-[min(660px,105cqw)] rounded-full opacity-0 transition-[opacity,transform] duration-200 ease-out"
                style={{
                    background:
                        "radial-gradient(ellipse closest-side at center, #fffbf521 0%, #fffbf514 32%, #fffbf508 62%, transparent 100%)",
                }}
            />

            {/* side guides */}
            <div aria-hidden className="pointer-events-none absolute inset-y-5 left-4 right-4 border-x border-card/15" />

            {/* meta bar */}
            <div className="relative mx-auto flex max-w-7xl items-center gap-3 px-6 pt-6 font-mono text-[10px] text-card/65">
        <span className="flex items-center gap-2">
          <i className="size-[7px] rounded-[2px] bg-lime" />
          PROJECT ARCHIVE <span className="max-sm:hidden">/ INDEX</span>
        </span>
                <span className="h-px flex-1 bg-card/15" />
                <span className="max-sm:hidden">EMMANUEL / SELECTED FILES</span>
                <span className="rounded border border-lime/50 px-2 py-1 text-lime">2026</span>
            </div>

            {/* giant outlined word */}
            <div
                aria-hidden
                className={`pointer-events-none absolute right-[3.4%] top-14 whitespace-nowrap text-[clamp(100px,26cqw,345px)] font-black leading-[0.85] tracking-[-0.085em] text-transparent ${outline}`}
            >
                WORK
            </div>

            {/* dotted curve */}
            <svg
                aria-hidden
                viewBox="0 0 1200 340"
                preserveAspectRatio="none"
                className="pointer-events-none absolute left-0 top-11 h-[340px] w-full"
            >
                <path
                    d="M-20 250 C170 250 210 48 410 75 S650 205 835 125 S1110 10 1220 135"
                    fill="none"
                    stroke="#ff4d9d96"
                    strokeWidth="1.2"
                    strokeDasharray="3 8"
                    vectorEffect="non-scaling-stroke"
                />
                <circle cx="410" cy="75" r="3" fill="#ff4d9da6" />
                <circle cx="835" cy="125" r="3" fill="#ddf35ba6" />
            </svg>

            <Star color="#ddf35b8c" className="left-[2%] top-16 -rotate-12" />
            <Star color="#ff4d9d7a" className="right-[2.6%] top-56 rotate-[14deg] max-sm:hidden" />

            {/* content */}
            <div className="relative mx-auto max-w-7xl px-6 pb-48 pt-24 md:pt-32">
        <span className="inline-block rounded-full border-2 border-card bg-foreground px-4 py-1.5 text-sm font-bold shadow-[2px_2px_0_#ff4d9d]">
          ◎ SELECTED WORK
        </span>

                <h2 className="mt-6 text-h2">
                    Most recent
                    <br />
                    <span className="mt-2 inline-block -rotate-2 rounded-2xl border-2 border-foreground bg-lime px-4 py-1 text-foreground shadow-[6px_6px_0_#ff4d9d]">
            shipped projects.
          </span>
                </h2>

                <ol className="mt-12">
                    {projects.map((p, i) => {
                        const accent = accents[i % 4];
                        return (
                            <li
                                key={p.name}
                                className="relative mt-3 pt-9 first:mt-0 md:sticky"
                                style={{ top: 88 + i * 14 }}
                            >
                                {/* folder tab (staggered left position, cycles every 3 cards) */}
                                <div
                                    aria-hidden
                                    className="absolute top-0 h-10 w-44 md:w-56"
                                    style={{
                                        left: `${24 + (i % 3) * 190}px`,
                                        clipPath: "polygon(0 100%, 9% 0, 91% 0, 100% 100%)",
                                        background: "#161617",
                                    }}
                                >
                                    {/* accent line on the tab */}
                                    <div
                                        className="absolute inset-x-[9%] top-0 h-[2px] opacity-70"
                                        style={{ background: accent }}
                                    />
                                    {/* top highlight to match the card's inset shadow */}
                                    <div className="absolute inset-x-0 top-0 h-px bg-white/10" />
                                </div>
                                <article
                                    className="rounded-sm group relative grid gap-6 overflow-hidden  border border-card/10 bg-[#161617] shadow-[inset_0_1px_0_#ffffff14,0_30px_60px_-30px_#000] transition-colors duration-300 md:grid-cols-[1fr_1.2fr] p-1 md:p-5"
                                    style={{ "--accent": accent } as React.CSSProperties}
                                >
                                    {/* corner glow */}
                                    <div
                                        aria-hidden
                                        className="pointer-events-none absolute -left-24 -top-28 size-72 rounded-full opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
                                        style={{ background: accent }}
                                    />

                                    {/* info */}
                                    <div className="relative flex flex-col p-3 md:p-5">
                                        <div className="flex items-center justify-between font-mono text-[11px] text-card/50">
              <span>
                {String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
              </span>
                                            <span
                                                className="rounded-full border px-2.5 py-1 text-[10px] font-semibold"
                                                style={{ borderColor: `${accent}66`, color: accent }}
                                            >
                {p.year}
              </span>
                                        </div>

                                        <p
                                            className="mt-8 text-6xl font-black leading-none tracking-[-0.07em] text-transparent md:text-7xl"
                                            style={{ WebkitTextStroke: `1.5px ${accent}` }}
                                        >
                                            {String(i + 1).padStart(2, "0")}
                                        </p>

                                        <h3 className="mt-6 text-2xl font-bold tracking-tight">{p.name}</h3>
                                        <p className="mt-1 font-mono text-xs text-card/45">{p.category}</p>
                                        <p className="mt-4 max-w-md text-card/65">{p.blurb}</p>

                                        <div className="mt-5 flex flex-wrap gap-2">
                                            {p.tags.map(({ name, Icon }) => (
                                                <span
                                                    key={name}
                                                    className="inline-flex items-center gap-1.5 rounded-md bg-card/[0.06] px-2.5 py-1.5 font-mono text-[11px] text-card/80"
                                                >
                  {Icon && <Icon className="size-3.5" style={{ color: accent }} />}
                                                    {name}
                </span>
                                            ))}
                                        </div>

                                        <div className="mt-auto pt-8">
                                            {p.url ? (
                                                <a
                                                    href={p.url}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="group/btn inline-flex w-fit items-center gap-4 rounded-full py-1.5 pl-5 pr-1.5 font-bold text-foreground transition hover:-translate-y-0.5"
                                                    style={{ background: accent }}
                                                >
                                                    View project
                                                    <span className="grid size-10 place-items-center rounded-full bg-foreground text-card transition-transform group-hover/btn:rotate-45">
                    ↗
                  </span>
                                                </a>
                                            ) : (
                                                <span className="inline-flex items-center gap-2 rounded-full border border-card/15 px-4 py-2 font-mono text-[11px] text-card/50">
                  <i className="size-1.5 rounded-full" style={{ background: accent }} />
                  CASE STUDY SOON
                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* artwork: browser frame */}
                                    <div className="relative min-h-72 overflow-hidden rounded-2xl border border-card/10 bg-black/40">
                                        <div className="flex items-center gap-2 border-b border-card/10 px-4 py-2.5">
                                            <i className="size-2.5 rounded-full bg-card/20" />
                                            <i className="size-2.5 rounded-full bg-card/20" />
                                            <i className="size-2.5 rounded-full bg-card/20" />
                                            <span className="ml-3 flex-1 truncate rounded-md bg-card/[0.06] px-3 py-1 font-mono text-[10px] text-card/45">
                {p.url ? p.url.replace("https://", "") : `${p.name.toLowerCase().replace(/\s+/g, "")}.app`}
              </span>
                                        </div>

                                        <div className="relative h-[calc(100%-41px)] min-h-60">
                                            {p.image ? (
                                                <Image
                                                    src={p.image}
                                                    alt={p.name}
                                                    fill
                                                    sizes="(min-width: 768px) 55vw, 100vw"
                                                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                                                />
                                            ) : (
                                                <div className="grid size-full place-items-center bg-[radial-gradient(#fffbf51a_1px,transparent_1px)] bg-[size:18px_18px] p-6 text-center">
                  <span
                      className="text-4xl font-black tracking-[-0.06em] text-transparent md:text-5xl"
                      style={{ WebkitTextStroke: `1px ${accent}99` }}
                  >
                    {p.name}
                  </span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </article>
                            </li>
                        );
                    })}
                </ol>
            </div>

            {/* footer */}
            <div
                aria-hidden
                className={`pointer-events-none absolute bottom-6 right-[3.4%] text-[clamp(55px,17cqw,220px)] font-black leading-[0.9] tracking-[-0.085em] text-transparent ${outline}`}
            >
                ARCHIVE.
            </div>
            <div className="absolute bottom-6 left-6 font-mono text-[10px] text-card/55 md:left-11">
                ◎ END OF SELECTED FILES
            </div>
        </section>
    );
}