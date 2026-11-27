/**
 * The `01 / about` style label plus an optional heading and description.
 * `index` is passed as a string so leading zeros are preserved.
 */
export function SectionHeading({
  id,
  index,
  label,
  title,
  description,
}: {
  id?: string;
  index: string;
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-10 max-w-2xl sm:mb-12">
      <p className="text-muted font-mono text-xs tracking-wider">
        <span className="text-accent">{index}</span>
        <span aria-hidden="true"> / </span>
        <span className="sr-only">section: </span>
        {label}
      </p>
      <h2
        id={id}
        className="mt-3 text-2xl font-semibold tracking-tight text-balance sm:text-3xl"
      >
        {title}
      </h2>
      {description ? (
        <p className="text-muted mt-3 leading-relaxed text-pretty">{description}</p>
      ) : null}
    </div>
  );
}
