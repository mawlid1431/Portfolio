import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Section h2 with the reference's diagonal gradient text fill. The accent
 * chunk keeps the reference's contrast (lighter weight + italic), set in the
 * brand's JetBrains Mono instead of a serif.
 */
export default function SectionHeading({
  children,
  accent,
  align = "center",
  as: Tag = "h2",
  className,
}: {
  children: ReactNode;
  accent?: ReactNode;
  align?: "center" | "left";
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <Tag
      className={cn(
        "font-display text-[28px] leading-[1.15] font-bold tracking-[-0.03em] text-cream sm:text-[32px] md:text-[44px]",
        align === "center" ? "text-center" : "text-left",
        className,
      )}
    >
      <span className="text-fill-linear">
        {children}
        {accent ? (
          <>
            {" "}
            <span className="font-normal italic">{accent}</span>
          </>
        ) : null}
      </span>
    </Tag>
  );
}
