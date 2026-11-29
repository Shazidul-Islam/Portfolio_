/** Tech stack shown as small code-style chips. */
export default function TechChips({
  items,
  className = "",
}: {
  items: string[];
  className?: string;
}) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((t) => (
        <li
          key={t}
          className="rounded-md border border-line bg-bg px-2 py-1 font-mono text-xs text-muted"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}
