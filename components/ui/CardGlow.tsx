/**
 * Faint radial highlight pinned to a card corner — the reference adds one
 * to every card (ServiceCard, FAQ, pricing) at 10% opacity.
 */
export default function CardGlow({
  at = "93.7% 8.1%",
  accent = false,
}: {
  at?: string;
  accent?: boolean;
}) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 opacity-10"
      style={{
        background: `radial-gradient(50% 50% at ${at}, ${
          accent ? "var(--glow-accent)" : "var(--glow-soft)"
        } 0%, transparent 100%)`,
      }}
    />
  );
}
