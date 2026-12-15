"use client";

import { useRef } from "react";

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

export default function DarkBackdrop({ children }: { children: React.ReactNode }) {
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
        <div
            onPointerMove={move}
            onPointerLeave={leave}
            className="relative mt-24 overflow-hidden bg-foreground text-card [container-type:inline-size]"
            style={{
                backgroundImage: [
                    "radial-gradient(ellipse 75% 340px at 7% 2%, #ff4d9d24, transparent 95%)",
                    "radial-gradient(ellipse 48% 500px at 100% 28%, #ddf35b12, transparent 85%)",
                    "radial-gradient(ellipse 55% 600px at 0% 45%, #a9e6ff1a, transparent 85%)",
                    "radial-gradient(ellipse 60% 600px at 100% 70%, #ff4d9d1c, transparent 90%)",
                    "radial-gradient(ellipse 80% 450px at 0% 99%, #ddf35b12, transparent 90%)",
                    "radial-gradient(circle, #fffbf51c 0.9px, transparent 1px)",
                ].join(","),
                backgroundSize: "auto, auto, auto, auto, auto, 24px 24px",
            }}
        >
            <div
                ref={spot}
                aria-hidden
                className="pointer-events-none absolute left-0 top-0 z-0 h-[min(540px,95cqw)] w-[min(660px,105cqw)] rounded-full opacity-0 transition-[opacity,transform] duration-200 ease-out"
                style={{
                    background:
                        "radial-gradient(ellipse closest-side at center, #fffbf521 0%, #fffbf514 32%, #fffbf508 62%, transparent 100%)",
                }}
            />

            <div aria-hidden className="pointer-events-none absolute inset-y-5 left-4 right-4 border-x border-card/15" />

            <div className="relative mx-auto flex max-w-7xl items-center gap-3 px-6 pt-6 font-mono text-[10px] text-card/65">
        <span className="flex items-center gap-2">
          <i className="size-[7px] rounded-[2px] bg-lime" />
          THE ARCHIVE <span className="max-sm:hidden">/ INDEX</span>
        </span>
                <span className="h-px flex-1 bg-card/15" />
                <span className="max-sm:hidden">EMMANUEL / HOW I BUILD</span>
                <span className="rounded border border-lime/50 px-2 py-1 text-lime">2026</span>
            </div>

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

            <div className="relative">{children}</div>
        </div>
    );
}