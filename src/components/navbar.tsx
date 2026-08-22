import { useEffect, useState } from "react";

import { LINKS, NAV_ITEMS } from "@/constants";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // scrollspy — highlight the section currently in view
  useEffect(() => {
    const ids = NAV_ITEMS.map((i) => i.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={
        "fixed inset-x-0 top-0 z-50 transition-all duration-500 " +
        (scrolled ? "floating-nav" : "")
      }
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <a href="#hero" className="flex items-center gap-2.5">
          <img src="/img/logo.webp" alt="" className="size-7 rounded-full" />
          <span className="text-[15px] font-semibold tracking-tight text-white">
            NoCap<span className="text-zinc-400">Limits</span>
          </span>
        </a>

        <div className="hidden items-center md:flex">
          {NAV_ITEMS.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className={
                "nav-hover-btn" +
                (active === href
                  ? " text-white after:origin-bottom-left after:scale-x-100"
                  : "")
              }
            >
              {label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-5">
          <a
            href={LINKS.dashboard}
            className="hidden text-[13px] font-medium text-zinc-400 transition-colors hover:text-white sm:block"
          >
            Log in
          </a>
          <a
            id="get-key-button"
            href={LINKS.signup}
            className="rounded-full bg-white px-4 py-2 text-[13px] font-medium text-black transition-all duration-300 hover:bg-zinc-200 active:scale-[0.98]"
          >
            Get free key
          </a>
        </div>
      </nav>
    </header>
  );
};
