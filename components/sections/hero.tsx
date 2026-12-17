"use client";

import { useRef } from "react";
import MagnetLines from "@/components/MagnetLines";
import RotatingRole from "@/components/rotating-role";
import HeroSwarm from "@/components/hero-swarm";

const Hero = () => {
    const section = useRef<HTMLElement>(null);

    return (
        <section
            ref={section}
            data-swarm-pending
            className="relative h-svh min-h-[600px] w-full overflow-hidden"
            id={'home'}
        >
            <div className="absolute inset-0">
                <MagnetLines
                    lineColor="#ffc9e2"
                    spacing={30}
                    lineWidth={2}
                    lineHeight={18}
                    mode="spiral"
                    shape="line"
                    radius={200}
                    fade={0.65}
                    baseAngle={-10}
                    edgeFade={0.7}
                    stretch={0.4}
                    reach={0}
                    scatter={0}
                    inertia={0.35}
                    bounce={0.3}
                    ripple={0.3}
                    rainbow={false}
                    tiltX={0}
                    tiltY={0}
                    clickPulse
                    intro
                    idle={false}
                />
            </div>

            <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-7xl flex-col items-start justify-end p-4">
                <h1 data-swarm="TYPE" className="text-h3 md:text-h1">
                    Design and Build<br /> Fast Modern Apps
                </h1>

                <div data-swarm="COLOR" className="mt-4 w-full max-w-[520px]">
                    <RotatingRole />
                </div>

                <p data-swarm="COPY" className="mt-8 max-w-xl text-[15px] text-muted">
                    GET DESIGNS THAT FEEL HUMAN.
                </p>

                <div className="my-7 flex w-full flex-col items-center justify-between gap-4 md:flex-row">
                    <p data-swarm="ABOUT" className="max-w-xl text-[15px] text-muted md:text-base">
                        I build modern web and mobile products for the Kenyan and wider East African market, combining thoughtful design, reliable engineering, and innovative technology to create meaningful digital experiences.
                    </p>

                    <a
                        data-swarm="ACTION"
                        href="#work"
                        className="group pointer-events-auto inline-flex w-full items-center justify-between gap-4 rounded-full border-2 border-foreground bg-primary py-1.5 pl-5 pr-1.5 font-bold shadow-[4px_4px_0_#0f0f0f] transition hover:-translate-y-0.5 md:max-w-[240px]"
                    >
                        Explore my work
                        <span className="grid size-10 place-items-center rounded-full bg-foreground text-primary transition-transform group-hover:rotate-45">
              ↗
            </span>
                    </a>
                </div>
            </div>

            <HeroSwarm scope={section} />
        </section>
    );
};

export default Hero;