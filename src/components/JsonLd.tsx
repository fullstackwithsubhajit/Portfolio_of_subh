interface JsonLdProps {
  data: Record<string, unknown>;
}

/**
 * Safely embeds Schema.org JSON-LD inside a Next.js Server Component.
 * Escapes `<` so string values cannot terminate the enclosing `<script>` tag.
 */
export default function JsonLd({ data }: JsonLdProps) {
  const safeJson = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJson }}
    />
  );
}
