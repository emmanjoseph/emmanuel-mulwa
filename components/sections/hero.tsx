"use client";


import MagnetLines from "@/components/MagnetLines";
import RotatingRole from "@/components/rotating-role";

const Hero = () => {
    return (
        <section className="relative h-svh min-h-[600px] w-full overflow-hidden">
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

            <div className="pointer-events-none relative z-10 max-w-7xl mx-auto flex h-full flex-col items-start justify-end p-4">
                <h1 className="text-display">
                    Hi there, I’m <br /> Emmanuel Mulwa
                </h1>

                <div className="mt-4 w-full max-w-[520px]">
                    <RotatingRole />
                </div>

                <p className="mt-8 max-w-xl text-base text-muted">
                    GET DESIGNS THAT FEEL HUMAN.
                </p>

                <div className="w-full items-center flex flex-col md:flex-row justify-between my-7">
                    <p className=" max-w-xl text-base text-muted">
                        I build modern web and mobile products for the Kenyan and wider East African market, combining thoughtful design, reliable engineering, and innovative technology to create meaningful digital experiences.
                    </p>

                    <a
                        href="#work"
                        className="w-full md:max-w-[240px] group pointer-events-auto inline-flex items-center justify-between gap-4 rounded-full border-2 border-foreground bg-primary py-1.5 pl-5 pr-1.5 font-bold shadow-[4px_4px_0_#0f0f0f] transition hover:-translate-y-0.5"
                    >
                        Explore my work
                        <span className="grid size-10 place-items-center rounded-full bg-foreground text-primary transition-transform group-hover:rotate-45">
      ↗
    </span>
                    </a>
                </div>

            </div>
        </section>
    );
};

export default Hero;