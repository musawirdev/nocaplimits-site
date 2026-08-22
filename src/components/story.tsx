import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

import { Button } from "./button";
import { LINKS } from "@/constants";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(useGSAP);

export const Story = () => {
  useGSAP(() => {
    gsap.from(".setup-reveal", {
      y: 24,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.1,
      scrollTrigger: { trigger: "#setup", start: "top 75%" },
    });
  }, []);

  return (
    <section id="setup" className="w-full py-28 md:py-36 bg-zinc-950/50">
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <p className="setup-reveal kicker text-center">Setup in seconds</p>
        <h2 className="setup-reveal mt-3 text-center font-zentry text-4xl leading-tight tracking-tight text-white md:text-5xl">
          Point any tool here.
          <br />
          <span className="text-zinc-500">Start building.</span>
        </h2>

        <div className="setup-reveal panel mt-12 p-6 md:p-8">
          <div className="font-mono text-sm text-zinc-400 rounded-xl border border-white/[0.08] bg-black/50 p-4 overflow-x-auto">
            <pre className="whitespace-pre">{`
# env (or your shell rc)
export ANTHROPIC_BASE_URL=https://api.nocaplimits.com
export ANTHROPIC_API_KEY=sk-live-xxxxxxxxxxxx

# that's it
claude .`}</pre>
            <span className="term-cursor" aria-hidden />
          </div>
        </div>

        <p className="setup-reveal mt-8 max-w-xl mx-auto text-center text-sm text-zinc-400">
          Compatible with every Anthropic SDK, OpenCode, Cursor, Continue, and raw curl.
        </p>

        <div className="setup-reveal mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href={LINKS.signup}>
            <Button id="signup-button">Get your free key</Button>
          </a>
          <a
            href={LINKS.apiDoc}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm font-medium text-zinc-400 transition-all duration-300 hover:border-white/30 hover:text-white"
          >
            API docs
          </a>
        </div>
      </div>
    </section>
  );
};