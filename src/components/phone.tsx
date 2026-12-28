import Image from "next/image";
import type { ReactNode } from "react";
import { cx } from "./ui";

/** Celular decorativo con una conversación de ejemplo. */
export function Phone({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      aria-hidden
      className={cx("overflow-hidden rounded-[52px] border-[9px] border-title bg-primary-50 text-title", className)}
    >
      <div className="bg-white px-5 pt-3 pb-4">
        <div className="flex items-center justify-between text-sm font-semibold">
          <span>9:41</span>
          <span className="h-6 w-24 rounded-full bg-title" />
          <span className="h-2.5 w-5 rounded-sm bg-title" />
        </div>
        <Image src="/images/logo.webp" alt="" width={90} height={23} className="mt-4" />
        <p className="mt-1.5 text-sm text-body">Conversación por WhatsApp</p>
      </div>
      <div className="flex flex-col gap-3 px-4 py-6 text-sm leading-5">{children}</div>
    </div>
  );
}

export function Bubble({ mine, children }: { mine?: boolean; children: ReactNode }) {
  return (
    <p
      className={cx(
        "max-w-[84%] rounded-card px-4 py-3",
        mine ? "self-end bg-primary-700 text-white" : "self-start bg-white",
      )}
    >
      {children}
    </p>
  );
}
