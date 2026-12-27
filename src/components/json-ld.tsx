/** The only way to write structured data, because it needs escaping. */
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        // Escape "<" so the data can never close the script tag.
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  );
}
