import gsap from "gsap";
import { useEffect, useRef, useState } from "react";

/**
 * Splash loading screen — black, "Popeye" wordmark under a circular logo,
 * animated loading dots. Fades out once the page has had a moment to
 * settle (fonts + first paint). Matches the Figma splash reference.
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
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#010103]"
      aria-hidden
    >
      {/* circular logo */}
      <div className="relative size-28 md:size-32">
        <div className="size-full overflow-hidden rounded-full border border-white/15">
          <img
            src="/img/popeye.jpg"
            alt=""
            className="size-full object-cover"
          />
        </div>
        {/* ring pulse */}
        <div className="splash-ring" />
      </div>

      {/* wordmark */}
      <h1
        className="mt-8 font-helvetica text-4xl tracking-wide text-white uppercase select-none md:text-5xl"
        style={{ fontFamily: "var(--font-helvetica)" }}
      >
        Popeye
      </h1>

      {/* loading dots */}
      <div className="mt-6 flex items-center gap-2">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="splash-dot"
            style={{ animationDelay: `${i * 0.18}s` }}
          />
        ))}
      </div>
    </div>
  );
};