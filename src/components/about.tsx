import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { LINKS } from "@/constants";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(useGSAP);

const LINEUP = [
  { brand: "Claude", models: "Opus · Sonnet · Haiku · Fable" },
  { brand: "OpenAI", models: "GPT-5.5 · GPT-5.4 Pro · GPT-5.4 · GPT-5.4 Mini · GPT-5.3 Codex" },
  { brand: "Gemini", models: "Gemini 3.5 Flash · Gemini 3.1 Pro · Gemini 3 Flash · more" },
  { brand: "DeepSeek", models: "V4 Pro · V4 Flash · R1" },
  { brand: "Qwen", models: "Qwen3 Max · Qwen3.7 Max · Qwen3.6 Plus · more" },
  { brand: "And more", models: "Grok 4.5 · Kimi K2.7 Code · Mistral · GLM · MiniMax · Mimo · Llama" },
];

const PLANS = [
  {
    name: "Pro",
    price: 10,
    tagline: "Great for everyday AI users.",
    featured: false,
  },
  {
    name: "5×",
    price: 30,
    tagline: "More usage for heavier AI workflows.",
    featured: false,
  },
  {
    name: "20×",
    price: 45,
    tagline: "For serious users who need significantly more usage.",
    featured: false,
  },
  {
    name: "Unlimited",
    price: 250,
    tagline: "Maximum usage for power users who don't want to worry about limits.",
    featured: true,
  },
];

export const About = () => {
  useGSAP(() => {
    gsap.from("#pricing .pricing-reveal", {
      y: 24,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.08,
      scrollTrigger: { trigger: "#pricing", start: "top 75%" },
    });
  }, []);

  return (
    <section id="pricing" className="w-full py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        {/* headline */}
        <div className="text-center">
          <p className="pricing-reveal kicker">One subscription · Every AI model</p>
          <h2 className="pricing-reveal mt-3 font-zentry text-4xl leading-tight tracking-tight text-white md:text-6xl">
            All your AI.
            <br />
            <span className="text-zinc-500">One place.</span>
          </h2>
          <p className="pricing-reveal mx-auto mt-5 max-w-xl text-base leading-relaxed text-zinc-400">
            Why pay for multiple AI subscriptions when one platform gives you the entire
            frontier — Claude, GPT, Gemini, DeepSeek, Qwen, Grok and dozens more behind a single key.
          </p>
        </div>

        {/* model lineup */}
        <div className="pricing-reveal mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-3">
          {LINEUP.map(({ brand, models }) => (
            <div key={brand} className="bg-[#050505] p-5 transition-colors duration-300 hover:bg-white/[0.03]">
              <h3 className="text-sm font-semibold tracking-tight text-white">{brand}</h3>
              <p className="mt-1.5 font-mono text-xs leading-relaxed text-zinc-500">{models}</p>
            </div>
          ))}
        </div>

        {/* plans */}
        <div className="mt-20 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {PLANS.map(({ name, price, tagline, featured }) => (
            <article
              key={name}
              className={
                "pricing-reveal flex flex-col rounded-2xl border p-7 transition-transform duration-300 hover:-translate-y-1 " +
                (featured
                  ? "border-white bg-white text-black shadow-[0_0_60px_rgba(255,255,255,0.08)]"
                  : "border-white/[0.08] bg-white/[0.02] hover:border-white/[0.18]")
              }
            >
              <div className="flex items-center justify-between">
                <h3 className={"text-sm font-semibold uppercase tracking-[0.2em] " + (featured ? "text-black" : "text-zinc-400")}>
                  {name}
                </h3>
                {featured && (
                  <span className="rounded-full border border-black/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">
                    Flagship
                  </span>
                )}
              </div>

              <div className="mt-5 flex items-baseline gap-1">
                <span className="text-4xl font-bold tracking-tight">${price}</span>
                <span className={"text-sm " + (featured ? "text-black/50" : "text-zinc-500")}>/mo</span>
              </div>

              <p className={"mt-3 flex-1 text-sm leading-relaxed " + (featured ? "text-black/70" : "text-zinc-400")}>
                {tagline}
              </p>

              <a
                href={LINKS.signup}
                className={
                  "mt-6 inline-flex items-center justify-center rounded-full py-3 text-sm font-semibold transition-all duration-300 active:scale-[0.98] " +
                  (featured
                    ? "bg-black text-white hover:bg-zinc-800"
                    : "bg-white text-black hover:bg-zinc-200")
                }
              >
                Get {name}
              </a>
            </article>
          ))}
        </div>

        {/* closing line */}
        <p className="pricing-reveal mt-16 text-center text-lg text-zinc-400">
          One account. One platform. Dozens of models.
          <br />
          <span className="text-white">Choose your plan. Choose your model. Get to work.</span>
        </p>
      </div>
    </section>
  );
};
