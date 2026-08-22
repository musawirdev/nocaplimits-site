import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(useGSAP);

const PRICE_ROWS = [
  ["auto", "9.00", "45.00", "smart router — best model per request"],
  ["claude-sonnet-4-5", "8.60", "42.80", "balanced everyday workhorse"],
  ["claude-haiku-4-5", "2.90", "14.25", "fast, cheap, great for batches"],
  ["claude-opus-4-8", "15.00", "75.00", "deep reasoning, toughest tasks"],
  ["claude-fable-5", "25.00", "125.00", "top-tier general intelligence"],
  ["gpt-5-4-mini", "1.60", "9.45", "OpenAI, lightweight & fast"],
  ["gpt-5-4", "5.25", "31.50", "OpenAI, full power"],
  ["grok-4-5", "1.80", "5.40", "xAI, uncensored energy"],
  ["deepseek-v4-pro", "1.35", "2.60", "cheap reasoning powerhouse"],
  ["gemini-3-5-flash", "4.05", "24.30", "Google, massive context"],
];

export const About = () => {
  useGSAP(() => {
    gsap.from("#pricing .pricing-reveal", {
      y: 24,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.1,
      scrollTrigger: { trigger: "#pricing", start: "top 75%" },
    });
  }, []);

  return (
    <section id="pricing" className="w-full py-28 md:py-36">
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <div className="text-center">
          <p className="pricing-reveal kicker">Pay per token</p>
          <h2 className="pricing-reveal mt-3 font-zentry text-4xl leading-tight tracking-tight text-white md:text-5xl">
            Simple pricing.
            <br />
            <span className="text-zinc-500">No subscriptions.</span>
          </h2>
        </div>

        <div className="pricing-reveal panel mt-12 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-white/[0.08] text-left">
                  <th className="px-5 py-4 text-xs font-medium uppercase tracking-wider text-zinc-500">Model</th>
                  <th className="px-5 py-4 text-xs font-medium uppercase tracking-wider text-zinc-500">Input / 1M</th>
                  <th className="px-5 py-4 text-xs font-medium uppercase tracking-wider text-zinc-500">Output / 1M</th>
                  <th className="hidden px-5 py-4 text-xs font-medium uppercase tracking-wider text-zinc-500 md:table-cell">Notes</th>
                </tr>
              </thead>
              <tbody>
                {PRICE_ROWS.map(([m, i, o, note]) => (
                  <tr
                    key={m}
                    className="border-b border-white/[0.04] transition-colors duration-200 last:border-0 hover:bg-white/[0.03]"
                  >
                    <td className="px-5 py-3.5 font-mono text-[13px] text-white">{m}</td>
                    <td className="px-5 py-3.5 text-zinc-300">${i}</td>
                    <td className="px-5 py-3.5 text-zinc-300">${o}</td>
                    <td className="hidden px-5 py-3.5 text-zinc-500 md:table-cell">{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="pricing-reveal mt-4 text-center text-xs text-zinc-600">
          + 34 more models · full list at api.nocaplimits.com/v1/models
        </p>
      </div>
    </section>
  );
};
