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
          className="border-line bg-bg text-muted rounded-md border px-2 py-1 font-mono text-xs"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}
