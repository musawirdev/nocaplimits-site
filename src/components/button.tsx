import type { PropsWithChildren, ReactNode } from "react";

import { cn } from "@/lib/utils";

interface ButtonProps {
  id?: string;
  children: ReactNode;
  containerClass?: string;
}

export const Button = ({
  id,
  children,
  containerClass,
}: PropsWithChildren<ButtonProps>) => {
  return (
    <button
      id={id}
      className={cn(
        "inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-all duration-300 hover:bg-zinc-200 active:scale-[0.98]",
        containerClass
      )}
    >
      {children}
    </button>
  );
};
