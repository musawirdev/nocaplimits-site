import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import { Button } from "./button";
import { LINKS } from "@/constants";

export const Hero = () => {
  useGSAP(() => {
    gsap.from(".hero-fade", {
      y: 24,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
      stagger: 0.08,
    });
  }, []);

  return (
    <section id="hero" className="relative min-h-dvh w-full flex items-center justify-center overflow-hidden">
      {/* subtle radial glow - barely there */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.03)_0%,_transparent_60%)]" />

      <div className="relative z-10 max-w-6xl px-5 md:px-8 text-center">
        <p className="hero-fade kicker">One endpoint · Every model</p>

        <h1 className="hero-fade mt-4 font-zentry text-5xl md:text-7xl lg:text-[5.5rem] leading-[1] tracking-tight text-white">
          Every model. <br />
          <span className="text-zinc-400">No cap limits.</span>
        </h1>

        <p className="hero-fade mt-6 max-w-2xl mx-auto text-base md:text-lg text-zinc-400 leading-relaxed">
          Drop-in Anthropic-compatible API. 44+ frontier models — Claude, GPT, Gemini, Grok, DeepSeek, Qwen.
          Pay per token. No subscriptions. No rate limit theater.
        </p>

        <div className="hero-fade mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href={LINKS.signup}>
            <Button id="get-free-key">Get your free key</Button>
          </a>
          <a
            href={LINKS.apiDoc}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm font-medium text-zinc-400 transition-all duration-300 hover:border-white/30 hover:text-white"
          >
            View API docs
          </a>
        </div>
      </div>

      {/* bottom logo mark */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-5">
        <img src="/img/logo.webp" alt="" className="size-10 rounded-full" />
      </div>
    </section>
  );
};