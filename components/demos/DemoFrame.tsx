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
    <div className="rounded-xl border border-dashed border-line bg-bg/60 p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="font-mono text-xs text-accent">▶ {title}</p>
        <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[10px] tracking-wide text-muted uppercase">
          try it
        </span>
      </div>
      {children}
      <p className="mt-4 font-mono text-[11px] leading-relaxed text-muted">{note}</p>
    </div>
  );
}
