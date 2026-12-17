"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FiHome, FiUser, FiFolder, FiTool } from "react-icons/fi";
import Image from "next/image";
const links = [
    { id: "home", label: "Home", Icon: FiHome },
    { id: "about", label: "About", Icon: FiUser },
    { id: "work", label: "Work", Icon: FiFolder },
    { id: "tools", label: "Tools", Icon: FiTool },
];

const TopBar = () => {
    const [active, setActive] = useState("home");

    useEffect(() => {
        const ids = [...links.map((l) => l.id), "contact"];
        const sections = ids
            .map((id) => document.getElementById(id))
            .filter(Boolean) as HTMLElement[];

        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
            },
            { rootMargin: "-45% 0px -50% 0px" }
        );
        sections.forEach((s) => io.observe(s));
        return () => io.disconnect();
    }, []);

    return (
        <>
            <header className="absolute inset-x-0 top-0 z-40 mx-auto max-w-7xl px-6 py-4">
                <Link
                    href="/"
                    className="text-2xl font-black tracking-[-0.06em] flex items-center gap-2"
                >
                    <Image src={'/brain.png'} alt={"brain"} width={28} height={28}/>
                    mannuR<span className="text-primary">.</span>
                </Link>
            </header>

            <nav
                aria-label="Primary"
                className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-[22px] border-2 border-foreground bg-foreground p-1.5 font-mono text-xs text-card shadow-[4px_4px_0_#ff4d9d] md:bottom-auto md:left-auto md:right-6 md:top-4 md:translate-x-0"
            >
                {links.map(({ id, label, Icon }) => {
                    const on = active === id;
                    return (
                        <a
                            key={id}
                            href={`#${id}`}
                            aria-current={on ? "page" : undefined}
                            className={`flex flex-col items-center gap-1 rounded-2xl px-3 py-2 transition-colors md:flex-row md:gap-2 md:px-4 ${
                                on ? "bg-lime text-foreground" : "text-card/80 hover:text-lime"
                            }`}
                        >
                            <Icon className="size-[18px]" />
                            <span className="max-sm:text-[10px]">{label}</span>
                        </a>
                    );
                })}

                <a
                    href="#contact"
                    className="group ml-1 flex items-center gap-2 rounded-2xl bg-primary py-2 pl-4 pr-2 font-bold text-foreground transition hover:-translate-y-0.5 max-sm:hidden"
                >
                    Say hello
                    <span className="grid size-7 place-items-center rounded-full bg-lime text-sm transition-transform group-hover:rotate-45">
            ↗
          </span>
                </a>
            </nav>
        </>
    );
};

export default TopBar;