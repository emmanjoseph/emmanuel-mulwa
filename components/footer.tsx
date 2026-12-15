"use cache"
import {io} from "next/cache";

const links = ["Home", "About", "Work", "Tools", "Contact"];

const Footer =async () => {
    await io()
    return (
        <footer className="relative border-t border-card/15">
            <div
                aria-hidden
                className="pointer-events-none absolute bottom-0 right-[3.4%] whitespace-nowrap text-[clamp(55px,17cqw,220px)] font-black leading-[0.9] tracking-[-0.085em] text-transparent [-webkit-text-stroke:1px_#fffbf533]"
            >
                EMMANUEL.
            </div>

            <div className="relative mx-auto flex max-w-7xl flex-col gap-8 px-6 pb-28 pt-12 md:flex-row md:items-start md:justify-between">
                <div>
                    <p className="text-2xl font-black tracking-[-0.06em]">
                        Emmanuel<span className="text-primary">.</span>
                    </p>
                    <p className="mt-2 font-mono text-[10px] text-card/55">
                        ◎ NAIROBI · EAST AFRICA
                    </p>
                </div>

                <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs">
                    {links.map((l) => (
                        <li key={l}>
                            <a href={`#${l.toLowerCase()}`} className="text-card/70 transition hover:text-lime">
                                {l}
                            </a>
                        </li>
                    ))}
                </ul>

                <p className="font-mono text-[10px] text-card/55 md:text-right">
                    © {new Date().getFullYear()} EMMANUEL
                    <br />
                    BUILT WITH NEXT.JS
                </p>
            </div>
        </footer>
    );
};

export default Footer;