import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

import { AnimatedTitle } from "./animated-title";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(useGSAP);

const PRICE_ROWS = [
  ["auto", "9.00", "45.00", "smart router — best model per request"],
  ["claude-sonnet-4-5", "8.60", "42.80", "balanced everyday workhorse"],
  ["claude-haiku-4-5", "2.90", "14.25", "fast, cheap, great for batches"],
  ["claude-opus-4-8", "15.00", "75.00", "deep reasoning, toughest tasks"],
  ["claude-fable-5", "25.00", "125.00", "top-tier general intelligence"],
  ["gpt-5-4-mini", "1.60", "9.45", "openAI, lightweight & fast"],
  ["gpt-5-4", "5.25", "31.50", "openAI, full power"],
  ["grok-4-5", "1.80", "5.40", "xAI, uncensored energy"],
  ["deepseek-v4-pro", "1.35", "2.60", "cheap reasoning powerhouse"],
  ["gemini-3-5-flash", "4.05", "24.30", "google, massive context"],
];

export const About = () => {
  useGSAP(() => {
    const clipAnimation = gsap.timeline({
      scrollTrigger: {
        trigger: "#clip",
        start: "center center",
        end: "+=800 center",
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
      },
    });

    clipAnimation.to(".mask-clip-path", {
      width: "100vw",
      height: "100vh",
      borderRadius: 0,
    });
  });

  return (
    <div id="pricing" className="min-h-screen w-screen">
      <div className="relative mt-36 mb-8 flex flex-col items-center gap-5">
        <p className="font-general text-sm uppercase md:text-[10px]">
          Welcome to NocapLimits
        </p>

        <AnimatedTitle containerClass="mt-5 !text-black text-center">
          {
            "Every m<b>o</b>del. No cap <br /> l<b>i</b>mits. Ever."
          }
        </AnimatedTitle>

        <div className="about-subtext" style={{ zIndex: 20 }}>
          <p>One API key unlocks 44+ frontier models across every family</p>
          <p>Pay per token — no subscriptions, no surprises, no cap limits</p>
        </div>
      </div>

      {/* pricing strip */}
      <div className="container mx-auto max-w-4xl px-5 pb-8">
        <div className="overflow-x-auto rounded-lg border border-black/10 bg-white/5 backdrop-blur">
          <table className="w-full border-collapse text-sm text-violet-950">
            <thead>
              <tr className="bg-violet-300 text-left">
                <th className="p-3 font-semibold">Model</th>
                <th className="p-3 font-semibold">Input / 1M tok</th>
                <th className="p-3 font-semibold">Output / 1M tok</th>
                <th className="p-3 font-semibold">Notes</th>
              </tr>
            </thead>
            <tbody>
              {PRICE_ROWS.map(([m, i, o, note]) => (
                <tr key={m} className="border-t border-violet-300/40">
                  <td className="p-3 font-semibold">{m}</td>
                  <td className="p-3">${i}</td>
                  <td className="p-3">${o}</td>
                  <td className="p-3 text-violet-950/60">{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="p-3 text-xs text-violet-950/60">
            + 34 more models · full list at api.nocaplimits.com/v1/models
          </p>
        </div>
      </div>

      <div className="h-dvh w-screen" id="clip">
        <div className="mask-clip-path about-image">
          <img
            src="/img/about.svg"
            alt="Models grid"
            className="absolute top-0 left-0 size-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};