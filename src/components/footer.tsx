import { LINKS, SOCIAL_LINKS } from "@/constants";

export const Footer = () => {
  return (
    <footer className="w-full border-t border-white/[0.06] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 md:flex-row md:px-8">
        <div className="flex items-center gap-2.5">
          <img src="/img/logo.webp" alt="" className="size-6 rounded-full" />
          <span className="text-sm font-semibold text-white">
            NoCap<span className="text-zinc-400">Limits</span>
          </span>
        </div>

        <p className="text-xs text-zinc-600">
          &copy; {new Date().getFullYear()} NoCapLimits. All rights reserved.
        </p>

        <div className="flex items-center gap-5">
          <a
            href={LINKS.apiDoc}
            target="_blank"
            rel="noreferrer noopener"
            className="text-xs text-zinc-500 transition-colors hover:text-white"
          >
            API
          </a>
          {SOCIAL_LINKS.map(({ href, icon: Icon }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noreferrer noopener"
              className="text-zinc-600 transition-colors hover:text-white"
            >
              <Icon className="size-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
