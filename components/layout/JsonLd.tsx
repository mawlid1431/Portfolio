type JsonLdProps = {
  data: Record<string, unknown> | null;
  nonce?: string;
};

export default function JsonLd({ data, nonce }: JsonLdProps) {
  if (!data) return null;

  return (
    <script
      nonce={nonce}
      suppressHydrationWarning
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
