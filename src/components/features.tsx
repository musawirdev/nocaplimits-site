import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(useGSAP);

const FEATURES = [
  {
    n: "01",
    title: "Drop-in compatible",
    desc: "Anthropic-format /v1/messages. Claude Code, OpenCode, Cursor — swap the base URL and your tools work unchanged.",
  },
  {
    n: "02",
    title: "Auto router",
    desc: "One model id — auto — picks the best engine per request. You never choose wrong, never overpay for overkill.",
  },
  {
    n: "03",
    title: "Keys that obey you",
    desc: "Create, revoke and freeze keys from your dashboard in one click. Shown once, stored hashed.",
  },
  {
    n: "04",
    title: "Honest metering",
    desc: "Live per-model usage and spend down to the mill. Even mid-stream disconnects are metered exactly.",
  },
  {
    n: "05",
    title: "No cap limits",
    desc: "Free tier on signup, no subscriptions, no seat math. Top up when you need, pay only for tokens.",
  },
  {
    n: "06",
    title: "44+ models",
    desc: "Claude, GPT, Gemini, Grok, DeepSeek, Qwen, GLM, Kimi, MiniMax and more behind a single key.",
  },
];

export const Features = () => {
  useGSAP(() => {
    gsap.utils.toArray<HTMLElement>(".feature-card").forEach((card, i) => {
      gsap.from(card, {
        y: 24,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        delay: (i % 3) * 0.08,
        scrollTrigger: { trigger: card, start: "top 85%" },
      });
    });
  }, []);

  return (
    <section id="features" className="w-full py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <p className="kicker">Why NoCapLimits</p>
        <h2 className="mt-3 max-w-xl font-zentry text-4xl leading-tight tracking-tight text-white md:text-5xl">
          Built like infrastructure,
          <br />
          <span className="text-zinc-500">priced like a utility.</span>
        </h2>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ n, title, desc }) => (
            <article
              key={n}
              className="feature-card panel group p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.18] hover:bg-white/[0.04]"
            >
              <span className="font-mono text-xs text-zinc-600">{n}</span>
              <h3 className="mt-4 text-lg font-semibold tracking-tight text-white">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
