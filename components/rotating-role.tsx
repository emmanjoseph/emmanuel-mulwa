"use client";

import { useEffect, useState } from "react";

const roles = [
    "Full-Stack Developer",
    "Mobile Developer",
    "Web Developer",
    "Product Builder",
];
const colors = ["#ff4d9d", "#ddf35b", "#a9e6ff", "#ffc9e2"];

export default function RotatingRole() {
    const [index, setIndex] = useState(0);
    const [phase, setPhase] = useState("idle");

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        let timers: number[] = [];
        const later = (fn: () => void, ms: number) =>
            timers.push(window.setTimeout(fn, ms));

        const run = () => {
            timers = [];
            setPhase("select");
            later(() => {
                setIndex((i) => (i + 1) % roles.length);
                setPhase("swap");
            }, 570);
            later(() => setPhase("exit"), 1020);
            later(() => {
                setPhase("idle");
                later(run, 4500);
            }, 1350);
        };

        later(run, 4500);
        return () => timers.forEach(window.clearTimeout);
    }, []);

    return (
        <div className={`role role-${phase} relative w-full max-w-[520px] -rotate-2`}>
            <div
                className="rounded-[18px] border-2 border-foreground px-4 py-2.5 text-center shadow-[5px_5px_0_#0f0f0f] transition-colors duration-400"
                style={{ backgroundColor: colors[index % colors.length] }}
            >
        <span className="role-type block whitespace-nowrap text-[min(48px,8.5cqw)] font-black leading-tight tracking-[-0.055em]">
          {roles[index]}
        </span>
            </div>

            <div className="role-frame" aria-hidden="true">
                <i className="-left-[5px] -top-[5px]" />
                <i className="-right-[5px] -top-[5px]" />
                <i className="-bottom-[5px] -left-[5px]" />
                <i className="-bottom-[5px] -right-[5px]" />
            </div>

            <div className="role-cursor" aria-hidden="true">
                <svg width="27" height="31" viewBox="0 0 31 36">
                    <path
                        d="M3 2L28 22L16 23L11 34L3 2Z"
                        fill="#ddf35b"
                        stroke="#0f0f0f"
                        strokeWidth="2"
                        strokeLinejoin="round"
                    />
                </svg>
                <span>EDIT TYPE</span>
            </div>
        </div>
    );
}