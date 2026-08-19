import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { TiLocationArrow } from "react-icons/ti";

import { Button } from "./button";
import { LINKS } from "@/constants";

gsap.registerPlugin(useGSAP);
gsap.registerPlugin(ScrollTrigger);

export const Hero = () => {
  useGSAP(() => {
    gsap.set("#video-frame", {
      clipPath: "polygon(14% 0%, 72% 0%, 90% 90%, 0% 100%)",
      borderRadius: "0 0 40% 10%",
    });

    gsap.from("#video-frame", {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      borderRadius: "0 0 0 0",
      ease: "power1.inOut",
      scrollTrigger: {
        trigger: "#video-frame",
        start: "center center",
        end: "bottom center",
        scrub: true,
      },
    });
  });

  useGSAP(() => {
    gsap.from("#hero-copy", {
      y: 60,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out",
      delay: 0.3,
    });
  });

  return (
    <section id="hero" className="relative h-dvh w-screen overflow-x-hidden">
      <div
        id="video-frame"
        className="bg-blue-75 relative z-10 h-dvh w-screen overflow-hidden rounded-lg"
      >
        {/* animated gradient canvas (replaces the old video background) */}
        <div className="absolute top-0 left-0 size-full bg-[radial-gradient(120%_120%_at_20%_10%,#12263a_0%,#0b0e14_45%,#020409_100%)]" />
        <div className="absolute -top-24 -left-24 size-96 rounded-full bg-cyan-400/20 blur-[120px]" />
        <div className="absolute right-0 bottom-0 size-[28rem] rounded-full bg-violet-500/20 blur-[140px]" />
        <div className="absolute top-1/3 left-1/2 size-72 -translate-x-1/2 rounded-full bg-blue-500/10 blur-[100px]" />
        {/* subtle grid */}
        <div className="absolute top-0 left-0 size-full opacity-[0.15] [background-image:linear-gradient(#5eead4_1px,transparent_1px),linear-gradient(90deg,#5eead4_1px,transparent_1px)] [background-size:56px_56px]" />

        <h1 className="special-font hero-heading text-blue-75 absolute right-5 bottom-5 z-40">
          Nocap<b>Limits</b>
        </h1>

        <div id="hero-copy" className="absolute top-0 left-0 z-40 size-full">
          <div className="mt-24 px-5 sm:px-10">
            <h1 className="special-font hero-heading text-blue-100">
              Every m<b>o</b>del.
            </h1>

            <p className="font-robert-regular mb-5 max-w-md text-blue-100">
              44+ models · Claude, GPT, Gemini, Grok & more <br />
              No cap limits. Pay per token only.
            </p>

            <Button
              id="get-free-key"
              leftIcon={TiLocationArrow}
              containerClass="bg-yellow-300 flex-center gap-1"
            >
              <a href={LINKS.signup} className="text-black">
                Get your free key
              </a>
            </Button>
          </div>
        </div>
      </div>

      <h1 className="special-font hero-heading absolute right-5 bottom-5 text-black">
        Nocap<b>Limits</b>
      </h1>
    </section>
  );
};