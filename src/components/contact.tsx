import { Button } from "./button";

export const Contact = () => {
  return (
    <section id="contact" className="my-20 min-h-96 w-screen px-10">
      <div className="relative rounded-lg bg-black py-24 text-blue-50 sm:overflow-hidden">
        {/* ambient glows (replaces the old side images) */}
        <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-cyan-400/20 blur-[110px]" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-violet-500/20 blur-[130px]" />

        <div className="flex flex-col items-center text-center">
          <p className="font-general text-[10px] uppercase">Join NocapLimits</p>

          <p className="special-font font-zentry mt-10 w-full text-5xl leading-[0.9] md:text-[6rem]">
            Let&apos;s b<b>u</b>ild the
            <br /> new era of <br /> AI acc<b>e</b>ss together
          </p>

          <Button containerClass="mt-10 cursor-pointer">
            <a href="mailto:support@nocaplimits.com">Contact Us</a>
          </Button>
          <p className="mt-4 text-sm text-blue-50/50">
            Telegram: t.me/nocaplimits · support@nocaplimits.com
          </p>
        </div>
      </div>
    </section>
  );
};