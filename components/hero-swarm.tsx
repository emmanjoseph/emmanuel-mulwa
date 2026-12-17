"use client";

import { useEffect, useLayoutEffect, useRef } from "react";

const useBeforePaint = typeof window === "undefined" ? useEffect : useLayoutEffect;

const INK = "#0f0f0f";
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const smooth = (v: number) => {
    const x = clamp(v);
    return x * x * (3 - 2 * x);
};
const mix = (a: number, b: number, p: number) => a + (b - a) * p;

// a/b = when each cursor selects its target (0..1 of the total duration)
// origin = where the cursor enters from, as a fraction of the hero
const CONFIG: Record<string, { color: string; a: number; b: number; origin: [number, number] }> = {
    TYPE: { color: "#a9e6ff", a: 0.02, b: 0.4, origin: [0.3, 0] },
    COLOR: { color: "#ddf35b", a: 0.14, b: 0.52, origin: [0.04, 0.34] },
    COPY: { color: "#ff4d9d", a: 0.3, b: 0.58, origin: [0.94, 0.7] },
    ABOUT: { color: "#6a45ff", a: 0.36, b: 0.66, origin: [0.83, 0] },
    ACTION: { color: "#ffc9e2", a: 0.46, b: 0.74, origin: [0.9, 0.96] },
};
const KEYS = Object.keys(CONFIG);

type Rect = { x: number; y: number; w: number; h: number };

export default function HeroSwarm({
                                      scope,
                                      duration = 2.8,
                                  }: {
    scope: React.RefObject<HTMLElement | null>;
    duration?: number;
}) {
    const layer = useRef<HTMLDivElement>(null);
    const frames = useRef<(HTMLDivElement | null)[]>([]);
    const agents = useRef<(HTMLDivElement | null)[]>([]);
    const tags = useRef<(HTMLSpanElement | null)[]>([]);

    useBeforePaint(() => {
        const el = layer.current;
        const section = scope.current ?? el?.parentElement ?? null;
        if (!section || !el) return;

        const ready = () => section.removeAttribute("data-swarm-pending");

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            ready();
            return;
        }

        const found = Array.from(section.querySelectorAll<HTMLElement>("[data-swarm]"));
        if (!found.length) {
            ready();
            return;
        }

        const ms = Math.max(1600, duration * 1000);
        const W = el.clientWidth;
        const H = el.clientHeight;
        const base = el.getBoundingClientRect();
        const sx = base.width / W || 1;
        const sy = base.height / H || 1;
        const pad = 6;

        // measure everything BEFORE any animation changes the layout
        const bounds = (n: HTMLElement): Rect => {
            const r = n.getBoundingClientRect();
            const x = clamp((r.left - base.left) / sx - pad, 0, W - 1);
            const y = clamp((r.top - base.top) / sy - pad, 0, H - 1);
            return {
                x,
                y,
                w: Math.max(1, Math.min((r.right - base.left) / sx + pad - x, W - x)),
                h: Math.max(1, Math.min((r.bottom - base.top) / sy + pad - y, H - y)),
            };
        };

        const tasks = KEYS.map((name, i) => {
            const n = found.find((f) => f.dataset.swarm === name);
            return n ? { i, name, n, ...CONFIG[name], r: bounds(n) } : null;
        }).filter(Boolean) as {
            i: number;
            name: string;
            n: HTMLElement;
            color: string;
            a: number;
            b: number;
            origin: [number, number];
            r: Rect;
        }[];

        // paused animations, scrubbed by one shared playhead
        const animations: { animation: Animation; a: number; b: number }[] = [];
        const animate = (n: HTMLElement, k: Keyframe[], a: number, b: number) => {
            if (typeof n.animate !== "function") return;
            try {
                const animation = n.animate(k, {
                    duration: Math.max(1, (b - a) * ms),
                    easing: "cubic-bezier(.22,1,.36,1)",
                    fill: "both",
                });
                animation.pause();
                animation.currentTime = 0;
                animations.push({ animation, a, b });
            } catch {}
        };

        for (const t of tasks) {
            // reveal starts once the selection frame is mostly drawn
            const a = t.a + (t.b - t.a) * 0.62;
            animate(
                t.n,
                [
                    { opacity: 0, scale: "0.92", translate: "0 10px" },
                    { opacity: 1, scale: "1.012", translate: "0 0px", offset: 0.83 },
                    { opacity: 1, scale: "1", translate: "0 0px" },
                ],
                a,
                t.b
            );
            if (t.name === "TYPE") {
                const c = getComputedStyle(t.n).color;
                animate(t.n, [{ color: "#6a45ff" }, { color: "#ff4d9d", offset: 0.54 }, { color: c }], a, t.b);
            }
        }

        // animations are in place, so it's safe to unhide
        ready();

        // real pointer tracking for the final flight
        let pointer: { x: number; y: number } | null = null;
        const track = (e: PointerEvent) => {
            pointer = e.pointerType === "touch" ? null : { x: e.clientX, y: e.clientY };
        };
        window.addEventListener("pointermove", track, { passive: true, capture: true });

        const action = tasks.find((t) => t.name === "ACTION");
        const fallback: { x: number; y: number } = action
            ? { x: action.r.x + action.r.w + 12, y: Math.max(20, action.r.y - 18) }
            : { x: W * 0.85, y: H * 0.85 };

        const setAgent = (i: number, x: number, y: number, op: number, scale = 1) => {
            const node = agents.current[i];
            if (!node) return;
            const xx = clamp(x, 1, Math.max(1, W - 24));
            const yy = clamp(y, 1, Math.max(1, H - 27));
            node.style.transform = `translate3d(${xx}px,${yy}px,0) scale(${scale})`;
            node.style.opacity = String(clamp(op));
            const tag = tags.current[i];
            if (tag) {
                tag.style.left = xx > W - 110 ? "auto" : "21px";
                tag.style.right = xx > W - 110 ? "27px" : "auto";
            }
        };

        const setFrame = (i: number, r: Rect, progress: number, op: number) => {
            const node = frames.current[i];
            if (!node) return;
            node.style.left = `${r.x}px`;
            node.style.top = `${r.y}px`;
            node.style.width = `${r.w}px`;
            node.style.height = `${r.h}px`;
            node.style.transform = `scale(${Math.max(0.025, progress)})`;
            node.style.opacity = String(clamp(op));
        };

        let done = false;
        let raf = 0;
        const began = performance.now();

        const finish = () => {
            if (done) return;
            done = true;
            cancelAnimationFrame(raf);
            animations.forEach((a) => a.animation.cancel());
            frames.current.forEach((n) => n && (n.style.opacity = "0"));
            agents.current.forEach((n) => n && (n.style.opacity = "0"));
            window.removeEventListener("pointermove", track, true);
            window.removeEventListener("keydown", skip);
            document.removeEventListener("visibilitychange", onHide);
            ready();
        };
        const skip = (e: KeyboardEvent) => e.key === "Escape" && finish();
        const onHide = () => document.hidden && finish();
        window.addEventListener("keydown", skip);
        document.addEventListener("visibilitychange", onHide);

        const draw = (now: number) => {
            if (done) return;
            const time = (now - began) / ms;

            for (const t of tasks) {
                const { i, r } = t;
                const origin = { x: W * t.origin[0], y: H * t.origin[1] };

                if (time < t.a) {
                    setAgent(i, origin.x, origin.y, 0);
                    setFrame(i, r, 0, 0);
                    continue;
                }

                if (time <= t.b) {
                    // fly to the top-left corner, then drag out the selection
                    const q = (time - t.a) / (t.b - t.a);
                    const travel = smooth(q / 0.23);
                    const drag = smooth((q - 0.23) / 0.35);
                    const x = q < 0.23 ? mix(origin.x, r.x, travel) : r.x + r.w * drag;
                    const y = q < 0.23 ? mix(origin.y, r.y, travel) : r.y + r.h * drag;
                    setAgent(i, x, y, smooth(q / 0.16));
                    setFrame(i, r, drag, q < 0.23 ? 0 : q > 0.94 ? (1 - q) / 0.06 : 1);
                    continue;
                }

                // selection done: head for the real pointer
                setFrame(i, r, 1, 0);
                const p = smooth((time - t.b) / Math.max(0.05, 0.86 - t.b));
                const live = el.getBoundingClientRect();
                const target = pointer
                    ? { x: (pointer.x - live.left) / sx, y: (pointer.y - live.top) / sy }
                    : fallback;
                const start = { x: r.x + r.w, y: r.y + r.h };
                const arc = Math.sin(p * Math.PI) * Math.min(55, W * 0.065) * (i % 2 ? 1 : -1);
                const fade = time < 0.86 ? 0 : smooth((time - 0.86) / 0.1);
                setAgent(i, mix(start.x, target.x, p), mix(start.y, target.y, p) + arc, 1 - fade, 0.85);
            }

            for (const { animation, a, b } of animations) {
                animation.currentTime = clamp((time - a) / (b - a)) * Math.max(1, (b - a) * ms);
            }

            if (time < 1) raf = requestAnimationFrame(draw);
            else finish();
        };

        raf = requestAnimationFrame(draw);
        return finish;
    }, [duration, scope]);

    return (
        <div
            ref={layer}
            aria-hidden
            className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
        >
            {KEYS.map((name, i) => {
                const { color } = CONFIG[name];
                return (
                    <div key={`frame-${name}`}>
                        <div
                            ref={(n) => {
                                frames.current[i] = n;
                            }}
                            className="absolute left-0 top-0 size-0 origin-top-left rounded-[4px] border-2 opacity-0"
                            style={{ borderColor: color, boxShadow: `0 0 0 1px ${INK}` }}
                        >
                            {["-left-1 -top-1", "-right-1 -top-1", "-bottom-1 -left-1", "-bottom-1 -right-1"].map((pos) => (
                                <i
                                    key={pos}
                                    className={`absolute size-2 border ${pos}`}
                                    style={{ background: color, borderColor: INK }}
                                />
                            ))}
                        </div>

                        <div
                            ref={(n) => {
                                agents.current[i] = n;
                            }}
                            className="absolute left-0 top-0 origin-top-left opacity-0 will-change-transform"
                        >
                            <svg width="27" height="31" viewBox="0 0 31 36" className="max-sm:h-6 max-sm:w-5">
                                <path
                                    d="M3 2L28 22L16 23L11 34L3 2Z"
                                    fill={color}
                                    stroke={INK}
                                    strokeWidth="2"
                                    strokeLinejoin="round"
                                />
                            </svg>
                            <span
                                ref={(n) => {
                                    tags.current[i] = n;
                                }}
                                className="absolute left-[21px] top-5 whitespace-nowrap rounded-[5px] border-[1.5px] px-1.5 py-1 text-[10px] font-bold leading-none shadow-[2px_2px_0_#0f0f0f] max-sm:hidden"
                                style={{ background: color, borderColor: INK, color: name === "ABOUT" ? "#fff4f7" : INK }}
                            >
                {name}
              </span>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}