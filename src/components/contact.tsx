import { SOCIAL_LINKS } from "@/constants";

export const Contact = () => {
  return (
    <section id="contact" className="w-full py-28 md:py-36">
      <div className="mx-auto max-w-4xl px-5 md:px-8 text-center">
        <p className="kicker">Contact</p>
        <h2 className="mt-3 font-zentry text-4xl leading-tight tracking-tight text-white md:text-5xl">
          Questions?
          <br />
          <span className="text-zinc-500">We answer fast.</span>
        </h2>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {SOCIAL_LINKS.map(({ href, icon: Icon, label }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-sm text-zinc-400 transition-all duration-300 hover:border-white/30 hover:text-white"
            >
              <Icon className="size-4" />
              {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
