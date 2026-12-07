import { cn } from "@/lib/cn";

/**
 * Malitos horizontal wordmark from the brand kit (never retyped).
 * Light-text artwork on dark UI, dark-text artwork on light UI.
 * Height drives the size; the files are 5940×1440 (≈4.125:1).
 */
export default function Logo({
  className,
  label = "Malitos",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <span className={cn("relative block aspect-[5940/1440]", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/malitos-wordmark-light-text.svg"
        alt={label}
        width={5940}
        height={1440}
        className="logo-on-dark h-full w-full"
        draggable={false}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/malitos-wordmark-dark-text.svg"
        alt=""
        aria-hidden
        width={5940}
        height={1440}
        className="logo-on-light h-full w-full"
        draggable={false}
      />
    </span>
  );
}
