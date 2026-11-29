import Reveal from "./Reveal";

/** Section title with the monospace numbering label, e.g. "01 / about" (or "// 01 about" in source view). */
export default function SectionHeading({
  index,
  label,
  title,
  intro,
}: {
  index: string;
  label: string;
  title: string;
  intro?: string;
}) {
  return (
    <Reveal className="mb-10 max-w-3xl">
      <p className="text-accent font-mono text-sm">
        <span className="page-only">
          {index} / {label}
        </span>
        <span className="source-only">
          {"// "}
          {index} {label}
        </span>
      </p>
      <h2 className="display mt-3 text-5xl sm:text-6xl" style={{ lineHeight: 1 }}>
        {title}
      </h2>
      {intro && (
        <p className="text-muted mt-4 max-w-xl text-base leading-relaxed">{intro}</p>
      )}
    </Reveal>
  );
}
