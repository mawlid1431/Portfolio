import type { ReactNode } from "react";
import Icon, { type IconName } from "./Icon";

/** Rounded pill label that opens every section (reference SectionBadge). */
export default function SectionBadge({
  icon,
  children,
}: {
  icon: IconName;
  children: ReactNode;
}) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-line bg-ink px-4 py-2">
      <Icon name={icon} size={16} className="text-cream" />
      <p className="font-display text-xs leading-[1.3em] text-cream uppercase">{children}</p>
    </div>
  );
}
