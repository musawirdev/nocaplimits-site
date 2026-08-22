import gsap from "gsap";
import { useEffect, useRef, useState } from "react";

/**
 * Splash loading screen — pure black, horizontal lockup: circular avatar
 * on the left, bold "NoCapLimits" wordmark to its right. Fades out once
 * the page has had a moment to settle (fonts + first paint).
 */
export const Splash = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    // let fonts/images settle, then fade the whole splash away
    const t = setTimeout(() => {
      const root = rootRef.current;
      if (!root) return;
      gsap.to(root, {
        opacity: 0,
        duration: 0.8,
        ease: "power2.inOut",
        onComplete: () => setGone(true),
      });
    }, 2000);
    return () => clearTimeout(t);
  }, []);

  if (gone) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black"
      aria-hidden
    >
      {/* horizontal lockup: avatar + wordmark */}
      <div className="flex items-center gap-4 md:gap-5">
        <div className="relative size-20 md:size-24">
          {/* spinning ring around the logo */}
          <div className="splash-spin absolute -inset-[6px] rounded-full border-2 border-white/30 border-t-white" />
          <div className="size-full overflow-hidden rounded-full border border-white bg-black">
            <img
              src="/img/logo.jpg"
              alt=""
              className="size-full object-cover invert"
            />
          </div>
        </div>
        <h1
          className="select-none text-3xl font-bold tracking-tight text-white md:text-5xl"
          style={{ fontFamily: "var(--font-helvetica)" }}
        >
          NoCapLimits
        </h1>
      </div>
    </div>
  );
};
