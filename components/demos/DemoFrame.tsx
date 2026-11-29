/** Shared frame for the mini demos: label, the demo itself, and an honest note about what it is. */
export default function DemoFrame({
  title,
  note,
  children,
}: {
  title: string;
  note: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-line bg-bg/60 rounded-xl border border-dashed p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-accent font-mono text-xs">▶ {title}</p>
        <span className="border-line text-muted rounded-full border px-2 py-0.5 font-mono text-[10px] tracking-wide uppercase">
          try it
        </span>
      </div>
      {children}
      <p className="text-muted mt-4 font-mono text-[11px] leading-relaxed">{note}</p>
    </div>
  );
}
