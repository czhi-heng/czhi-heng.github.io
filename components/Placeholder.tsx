// Renders text and highlights placeholders such as "[METRIC?]" so gaps in the
// content are obvious in review. Remove the placeholders from data/*.ts before
// sharing the site.
const PLACEHOLDER = /(\[[^\]]+\?\])/g;

export function T({ children }: { children: string }) {
  const parts = children.split(PLACEHOLDER);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <mark key={i} className="placeholder">
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}
