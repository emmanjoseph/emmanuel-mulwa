const outline = "[-webkit-text-stroke:1px_#fffbf54d]";

const Cta = () => {
    return (
        <section id="contact" className="relative border-t border-card/15 pt-24 md:pt-32">
            <div
                aria-hidden
                className={`pointer-events-none absolute right-[3.4%] top-10 whitespace-nowrap text-[clamp(100px,26cqw,345px)] font-black leading-[0.85] tracking-[-0.085em] text-transparent ${outline}`}
            >
                HELLO
            </div>

            <div className="relative mx-auto max-w-7xl px-6 pb-32">
        <span className="inline-block rounded-full border-2 border-card bg-foreground px-4 py-1.5 text-sm font-bold shadow-[2px_2px_0_#ff4d9d]">
          ◎ LET’S TALK
        </span>

                <h2 className="mt-6 text-h2">
                    Got an idea?
                    <br />
                    Let’s{" "}
                    <span className="mt-2 inline-block -rotate-2 rounded-2xl border-2 border-foreground bg-lime px-4 py-1 text-foreground shadow-[6px_6px_0_#ff4d9d]">
            build it.
          </span>
                </h2>

                <p className="mt-8 max-w-xl text-lg text-card/70">
                    I’m taking on new web and mobile projects. Tell me what you’re building
                    and I’ll get back to you within a day.
                </p>

                <div className="mt-10 flex flex-wrap items-center gap-4">
                    <a
                        href="mailto:emmajoseph607@gmail.com"
                        className="group inline-flex items-center gap-4 rounded-full border-2 border-foreground bg-primary py-1.5 pl-6 pr-1.5 font-bold text-foreground shadow-[4px_4px_0_#ddf35b] transition hover:-translate-y-0.5"
                    >
                        Say hello
                        <span className="grid size-10 place-items-center rounded-full bg-foreground text-primary transition-transform group-hover:rotate-45">
              ↗
            </span>
                    </a>
                    <a
                        href="https://wa.me/254700441147"
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full border-2 border-card/60 px-6 py-3 font-bold transition hover:border-lime hover:text-lime"
                    >
                        WhatsApp me
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Cta;