type Props = { data: Record<string, unknown> };

/** Dane strukturalne schema.org; `<` zamieniane na < zgodnie z zaleceniem Next.js (XSS). */
export function JsonLd({ data }: Props) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
