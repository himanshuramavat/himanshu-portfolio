export default function JsonLd({ data }) {
  if (!data) return null;

  if (Array.isArray(data)) {
    const graph = data.filter(Boolean).map((entry) => {
      const { ["@context"]: _context, ...rest } = entry;
      return rest;
    });
    if (graph.length === 0) return null;

    return (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": graph,
          }),
        }}
      />
    );
  }

  const payload = data["@context"]
    ? data
    : { "@context": "https://schema.org", ...data };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}
