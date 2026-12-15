import type { IconType } from "react-icons";
import {
    SiNextdotjs,
    SiReact,
    SiTypescript,
    SiTailwindcss,
    SiNodedotjs,
    SiPostgresql,
    SiRedis,
    SiDrizzle,
    SiAppwrite,
    SiMikrotik,
    SiFramer,
    SiFigma, SiGit, SiGithub,
} from "react-icons/si";

type Tool = { name: string; Icon: IconType; color: string };

const tools: Tool[] = [
    { name: "Next.js", Icon: SiNextdotjs, color: "bg-lime" },
    { name: "React Native", Icon: SiReact, color: "bg-lime" },
    { name: "TypeScript", Icon: SiTypescript, color: "bg-lime" },
    { name: "Tailwind", Icon: SiTailwindcss, color: "bg-lime" },
    { name: "Node.js", Icon: SiNodedotjs, color: "bg-sky" },
    { name: "Postgres", Icon: SiPostgresql, color: "bg-sky" },
    { name: "Drizzle", Icon: SiDrizzle, color: "bg-sky" },
    { name: "Redis", Icon: SiRedis, color: "bg-sky" },
    { name: "Appwrite", Icon: SiAppwrite, color: "bg-sky" },
    { name: "MikroTik", Icon: SiMikrotik, color: "bg-pink" },
    { name: "Framer", Icon: SiFramer, color: "bg-pink" },
    { name: "Figma", Icon: SiFigma, color: "bg-pink" },
    { name: "Git", Icon: SiGit, color: "bg-pink" },
    { name: "Github", Icon: SiGithub, color: "bg-pink" },
];

const tilts = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"];

function Tile({ tool, i }: { tool: Tool; i: number }) {
    const { name, Icon, color } = tool;
    return (
        <li
            className={`${color} ${tilts[i % 4]} flex shrink-0 items-center gap-3 rounded-2xl border-2 border-foreground px-4 py-3 font-bold shadow-[4px_4px_0_#0f0f0f] transition-transform duration-300 hover:-translate-y-1 hover:rotate-0 hover:shadow-[6px_6px_0_#ff4d9d]`}
        >
      <span className="grid size-10 place-items-center rounded-xl border-2 border-foreground bg-card">
        <Icon className="size-5" />
      </span>
            {name}
        </li>
    );
}

function Row({ items, reverse = false }: { items: Tool[]; reverse?: boolean }) {
    return (
        <div className="group overflow-hidden py-3 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] motion-reduce:overflow-x-auto">
            <div
                className={`flex w-max motion-reduce:animate-none group-hover:[animation-play-state:paused] ${
                    reverse ? "animate-marquee-reverse" : "animate-marquee"
                }`}
            >
                {[0, 1].map((copy) => (
                    <ul
                        key={copy}
                        aria-hidden={copy === 1}
                        className="flex shrink-0 gap-4 pr-4"
                    >
                        {items.map((tool, i) => (
                            <Tile key={tool.name} tool={tool} i={i + copy} />
                        ))}
                    </ul>
                ))}
            </div>
        </div>
    );
}

const Tools = () => {
    const first = tools;
    const second = [...tools].reverse();

    return (
        <section id="tools" className="pt-14">
            <div className="max-w-7xl mx-auto flex flex-col gap-5 px-6 md:flex-row md:items-end md:justify-between">
                <div>
          <span className="inline-block rounded-full border-2 border-foreground bg-card px-4 py-1.5 text-sm font-bold shadow-[2px_2px_0_#ff4d9d]">
            ✳ TOOLBOX
          </span>
                    <h2 className="mt-6 text-h3">
                        The tools
                        <br />I{" "}
                        <span className="mt-2 inline-block -rotate-2 rounded-2xl border-2 border-foreground bg-pink px-4 py-1 shadow-[6px_6px_0_#0f0f0f]">
              build with.
            </span>
                    </h2>
                </div>
                <p className="max-w-sm text-lg text-foreground/75">
                    A small, sharp stack I use to take products from first commit to
                    production.
                </p>
            </div>

            <div className="relative mt-14 border-y-2 border-foreground bg-card bg-[radial-gradient(#0f0f0f24_1px,transparent_1px)] bg-[size:22px_22px] py-6">
                <Row items={first} />
                <Row items={second} reverse />

                <svg
                    aria-hidden
                    viewBox="0 0 64 64"
                    className="pointer-events-none absolute -top-8 right-[8%] size-14 rotate-12"
                >
                    <path
                        d="M32 3 L40 22 L61 24 L45 38 L49 59 L32 48 L15 59 L19 38 L3 24 L24 22 Z"
                        className="fill-lime stroke-foreground"
                        strokeWidth="1.8"
                        strokeLinejoin="round"
                    />
                </svg>
            </div>
        </section>
    );
};

export default Tools;