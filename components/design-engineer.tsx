"use client";

import { useEffect, useRef, useState } from "react";

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const step = (p: number, a: number, b: number) => {
    const x = clamp((p - a) / (b - a));
    return x * x * x * (x * (x * 6 - 15) + 10);
};

const steps = ["IDEATE", "CONNECT", "BUILD"];
const stepAt = [0.18, 0.48, 0.76];
const stepColor = ["bg-primary", "bg-sky", "bg-lime"];

function Frame({
                   draw,
                   opacity,
                   color,
                   label,
                   className = "-inset-1.5",
               }: {
    draw: number;
    opacity: number;
    color: string;
    label: string;
    className?: string;
}) {
    return (
        <span
            aria-hidden
            className={`pointer-events-none absolute origin-top-left border-2 ${className}`}
            style={{
                borderColor: color,
                opacity,
                transform: `scale(${Math.max(0.01, draw)})`,
            }}
        >
      {["-left-1 -top-1", "-right-1 -top-1", "-bottom-1 -left-1", "-bottom-1 -right-1"].map((pos) => (
          <i
              key={pos}
              className={`absolute size-2 border-[1.5px] bg-background ${pos}`}
              style={{ borderColor: color }}
          />
      ))}
            <span className="absolute -bottom-1 -right-1 flex translate-x-full translate-y-full items-start max-sm:hidden">
        <svg width="22" height="26" viewBox="0 0 31 36">
          <path
              d="M3 2L28 22L16 23L11 34L3 2Z"
              fill={color}
              stroke="#0f0f0f"
              strokeWidth="2"
              strokeLinejoin="round"
          />
        </svg>
        <b
            className="mt-4 whitespace-nowrap rounded border border-foreground px-1.5 py-1 text-[10px]"
            style={{ background: color }}
        >
          {label}
        </b>
      </span>
    </span>
    );
}

export default function DesignEngineer({
                                           first = "design",
                                           second = "engineer",
                                       }: {
    first?: string;
    second?: string;
}) {
    const root = useRef<HTMLDivElement>(null);
    const [p, setP] = useState(0);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setP(1);
            return;
        }
        const read = () => {
            const top = root.current!.getBoundingClientRect().top;
            const vh = window.innerHeight;
            setP(clamp((vh * 0.95 - top) / (vh * 0.78)));
        };
        read();
        window.addEventListener("scroll", read, { passive: true });
        window.addEventListener("resize", read);
        return () => {
            window.removeEventListener("scroll", read);
            window.removeEventListener("resize", read);
        };
    }, []);

    const merge = step(p, 0.49, 0.76);
    const accent = step(p, 0.75, 0.95);
    const r1 = step(p, 0.16, 0.36);
    const r2 = step(p, 0.22, 0.42);
    const cross = step(p, 0.37, 0.45) * (1 - step(p, 0.48, 0.65));
    const pct = (v: number) => Math.round(v * 100);

    const mixInk = (c: string, amount: number) =>
        `color-mix(in srgb, ${c} ${pct(amount)}%, #0f0f0f)`;

    const word = "relative inline-block whitespace-nowrap font-black leading-[1.04] tracking-[-0.075em]";

    return (
        <div ref={root} className="@container relative">
            <div className="relative isolate flex min-h-[260px] items-center justify-center py-16 sm:min-h-[340px] sm:py-24">
                <div
                    aria-hidden
                    className="absolute inset-0 -z-10 bg-[radial-gradient(#0f0f0f2e_1px,transparent_1px)] bg-[size:21px_21px] opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]"
                />
                {/* dotted purple curves */}
                <svg
                    aria-hidden
                    viewBox="0 0 1120 340"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-0 -z-10 size-full"
                    style={{ opacity: step(p, 0.05, 0.4) }}
                >
                    <path
                        d="M26 225 Q123 35 289 80 M832 254 Q1017 315 1092 120"
                        fill="none"
                        stroke="#6a45ff"
                        strokeWidth="1.5"
                        strokeDasharray="4 8"
                        vectorEffect="non-scaling-stroke"
                        opacity="0.45"
                    />
                </svg>

                {/* stars */}
                {[
                    { fill: "#ddf35b", pos: "left-[7%] top-[30%]", rotate: -12 },
                    { fill: "#ff4d9d", pos: "left-[93%] top-[65%]", rotate: 12 },
                ].map((star, i) => (
                    <svg
                        key={i}
                        aria-hidden
                        viewBox="0 0 64 64"
                        className={`pointer-events-none absolute size-6 sm:size-10 ${star.pos}`}
                        style={{
                            opacity: step(p, 0.08 + i * 0.04, 0.42),
                            transform: `translate(-50%, -50%) rotate(${star.rotate}deg)`,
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
                ))}

                {/* pink dashed guide line, shown only while the words connect */}
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-[6%] top-1/2 -z-10 border-t border-dashed border-primary"
                    style={{
                        opacity: step(p, 0.46, 0.57) * (1 - step(p, 0.71, 0.83)) * 0.65,
                    }}
                />

                <div className="absolute inset-x-2 top-3 flex items-center justify-between font-mono text-[9px] sm:inset-x-5 sm:top-4 sm:text-[11px]">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <i className="size-2 rounded-[2px] bg-primary shadow-[2px_2px_0_#0f0f0f]" />
            CREATIVE PROCESS
          </span>
                    <span
                        className="inline-flex items-center gap-1.5 rounded-md border border-foreground px-2 py-1 shadow-[2px_2px_0_#0f0f0f]"
                        style={{ background: `color-mix(in srgb, #ddf35b ${pct(step(p, 0.78, 0.96))}%, #fff4f7)` }}
                    >
            <i className={`size-1.5 rounded-full ${p >= 0.94 ? "bg-foreground" : "bg-primary"}`} />
                        {p < 0.45 ? "COMPOSE" : p < 0.76 ? "CONNECT" : "BUILD"}
          </span>
                </div>

                <div
                    className="relative flex items-center justify-center text-[min(132px,10cqw)]"
                    style={{ gap: `${0.12 - 0.045 * merge}em` }}
                    aria-label={`${first} ${second}`}
                >
          <span
              aria-hidden
              className={word}
              style={{
                  color: mixInk("#ff4d9d", 1 - merge),
                  opacity: r1,
                  transform: `translateY(${(1 - r1) * 12}px) scale(${0.94 + 0.06 * r1})`,
              }}
          >
            {first}
              <Frame
                  draw={step(p, 0.16, 0.3)}
                  opacity={step(p, 0.16, 0.2) * (1 - step(p, 0.48, 0.59))}
                  color="#ff4d9d"
                  label="DESIGN"
              />
          </span>

                    <span
                        aria-hidden
                        className="inline-block shrink-0 overflow-hidden text-[0.67em] font-medium leading-none"
                        style={{
                            width: `${0.63 * (1 - merge)}em`,
                            opacity: cross,
                            transform: `rotate(${merge * 90}deg)`,
                        }}
                    >
            ×
          </span>

                    <span
                        aria-hidden
                        className={`${word} rounded-[16px] px-[0.09em] pb-[0.065em] pt-[0.015em]`}
                        style={{
                            color: mixInk("#6a45ff", 1 - merge),
                            opacity: r2,
                            transform: `translateY(${(1 - r2) * 12}px) scale(${0.94 + 0.06 * r2})`,
                            background: `color-mix(in srgb, #ddf35b ${pct(accent)}%, transparent)`,
                            outline: `2px solid color-mix(in srgb, #0f0f0f ${pct(accent)}%, transparent)`,
                            boxShadow:
                                accent > 0.01
                                    ? `${accent * 4}px ${accent * 5}px 0 #0f0f0f, ${accent * 7}px ${accent * 9}px 0 #ff4d9d`
                                    : "none",
                        }}
                    >
            {second}
                        <Frame
                            draw={step(p, 0.22, 0.36)}
                            opacity={step(p, 0.22, 0.26) * (1 - step(p, 0.51, 0.59))}
                            color="#6a45ff"
                            label="ENGINEER"
                        />
          </span>

                    <Frame
                        draw={step(p, 0.7, 0.84)}
                        opacity={step(p, 0.69, 0.74) * (1 - step(p, 0.91, 0.99))}
                        color="#a9e6ff"
                        label="MERGE"
                        className="-inset-3"
                    />
                </div>

                <div className="absolute inset-x-2 bottom-3 flex flex-col items-center gap-3 sm:bottom-5">
                    <p
                        className="text-sm font-medium tracking-[-0.025em] sm:text-lg"
                        style={{
                            opacity: step(p, 0.78, 0.97),
                            transform: `translateY(${(1 - step(p, 0.78, 0.97)) * 7}px)`,
                        }}
                    >
                        Thoughtful design. Thoughtful code.
                    </p>

                    <ol aria-hidden className="flex items-center gap-2 font-mono text-[9px] sm:gap-3 sm:text-[10px]">
                        {steps.map((label, i) => (
                            <li key={label} className="flex items-center gap-2 sm:gap-3">
                                {i > 0 && (
                                    <span className="relative h-px w-3.5 bg-foreground/20 sm:w-7">
                    <span
                        className="absolute inset-0 origin-left bg-foreground"
                        style={{
                            transform: `scaleX(${step(p, i === 1 ? 0.32 : 0.62, i === 1 ? 0.58 : 0.92)})`,
                        }}
                    />
                  </span>
                                )}
                                <span
                                    className="inline-flex items-center gap-1"
                                    style={{ opacity: p >= stepAt[i] ? 1 : 0.48 }}
                                >
                  <i
                      className={`size-1.5 rounded-full border border-foreground ${p >= stepAt[i] ? stepColor[i] : ""}`}
                  />
                                    {label}
                </span>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </div>
    );
}