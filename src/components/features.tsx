import { PropsWithChildren, useRef, useState } from "react";
import { TiLocationArrow } from "react-icons/ti";

interface BentoTiltProps {
  className?: string;
}

const BentoTilt = ({
  children,
  className = "",
}: PropsWithChildren<BentoTiltProps>) => {
  const [transformStyle, setTransformStyle] = useState("");
  const itemRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!itemRef.current) return;

    const { left, top, width, height } =
      itemRef.current.getBoundingClientRect();

    const relativeX = (e.clientX - left) / width;
    const relativeY = (e.clientY - top) / height;

    const tiltX = (relativeY - 0.5) * 5;
    const tiltY = (relativeX - 0.5) * -5;

    const newTransform = `perspective(700px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(0.98, 0.98, 0.98)`;

    setTransformStyle(newTransform);
  };
  const handleMouseLeave = () => {
    setTransformStyle("");
  };

  return (
    <div
      ref={itemRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: transformStyle }}
    >
      {children}
    </div>
  );
};

interface BentoCardProps {
  gradient: string;
  title: React.ReactNode;
  description?: string;
  className?: string;
}

const BentoCard = ({ gradient, title, description, className = "" }: BentoCardProps) => {
  return (
    <article className={"relative size-full overflow-hidden " + className}>
      <div
        className="absolute top-0 left-0 size-full"
        style={{ background: gradient }}
      />
      <div className="absolute -top-10 -right-10 size-40 rounded-full bg-white/10 blur-3xl" />

      <div className="relative z-10 flex size-full flex-col justify-between p-5 text-blue-50">
        <div>
          <h1 className="bento-title special-font">{title}</h1>
          {description && (
            <p className="tetx-xl mt-3 max-w-64 md:text-base">{description}</p>
          )}
        </div>
      </div>
    </article>
  );
};

export const Features = () => {
  return (
    <section id="features" className="bg-black pb-52">
      <div className="container mx-auto px-3 md:px-10">
        <div className="px-5 py-32">
          <p className="font-circular-web text-lg text-blue-50">
            Built for the API economy
          </p>

          <p className="font-circular-web max-w-md text-lg text-blue-50 opacity-50">
            One endpoint, every frontier model. Swap your base URL and keep
            building — your tools work unchanged.
          </p>
        </div>

        <BentoTilt className="border-hsla relative mb-7 h-96 w-full overflow-hidden rounded-md md:h-[65vh]">
          <BentoCard
            gradient="radial-gradient(120% 160% at 15% 10%, #123 0%, #0b0e14 60%)"
            title={
              <>
                drop-<b>i</b>n
              </>
            }
            description="Anthropic-compatible /v1/messages. Claude Code, OpenCode, Cursor — point them at api.nocaplimits.com and go."
          />
        </BentoTilt>

        <div
          id="nexus"
          className="grid h-[135vh] grid-cols-2 grid-rows-3 gap-7"
        >
          <BentoTilt className="bento-tilt_1 row-span-1 md:col-span-1 md:row-span-2">
            <BentoCard
              gradient="radial-gradient(120% 160% at 20% 20%, #1d3a4a 0%, #0b0e14 65%)"
              title={
                <>
                  a<b>u</b>to
                </>
              }
              description="One model id — the router picks the best engine per request. You never choose wrong."
            />
          </BentoTilt>

          <BentoTilt className="bento-tilt_1 row-span-1 ms-32 md:col-span-1 md:ms-0">
            <BentoCard
              gradient="radial-gradient(120% 160% at 80% 20%, #2a1d4a 0%, #0b0e14 65%)"
              title={
                <>
                  k<b>e</b>ys
                </>
              }
              description="Create, revoke and freeze keys from your dashboard in one click."
            />
          </BentoTilt>

          <BentoTilt className="bento-tilt_1 me-14 md:col-span-1 md:me-0">
            <BentoCard
              gradient="radial-gradient(120% 160% at 20% 80%, #0f3a2e 0%, #0b0e14 65%)"
              title={
                <>
                  m<b>e</b>ters
                </>
              }
              description="Live per-model usage and spend. No mystery bills — ever."
            />
          </BentoTilt>

          <BentoTilt className="bento-tilt_2">
            <div className="flex size-full flex-col justify-between bg-yellow-300 p-5">
              <h1 className="bento-title special-font max-w-64 text-black">
                No c<b>a</b>p limits
              </h1>

              <TiLocationArrow className="m-5 scale-[5] self-end" />
            </div>
          </BentoTilt>

          <BentoTilt className="bento-tilt_2">
            <div className="flex size-full items-center justify-center bg-[#0f1422] p-5">
              <p className="special-font text-center text-4xl text-blue-50 md:text-6xl">
                44+ <br /> m<b>o</b>dels
              </p>
            </div>
          </BentoTilt>
        </div>
      </div>
    </section>
  );
};