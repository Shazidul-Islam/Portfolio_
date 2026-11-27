import type { Project } from "@/data/projects";

/**
 * Generated card artwork. Deliberately not a fake screenshot:
 * it is a typographic placeholder built from the project's own data.
 */
export function ProjectVisual({ project, index }: { project: Project; index: number }) {
  const isComingSoon = project.status === "coming-soon";

  return (
    <div className="border-line bg-surface-2 relative aspect-[16/9] overflow-hidden border-b">
      <div aria-hidden="true" className="bg-dots absolute inset-0 opacity-40" />

      <span className="text-muted absolute top-5 left-5 font-mono text-[10px] tracking-wider uppercase">
        {isComingSoon ? "coming soon" : "project"}
      </span>
      <span className="text-muted absolute top-5 right-5 font-mono text-[10px]">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="absolute inset-0 grid place-items-center">
        <span
          aria-hidden="true"
          className={`border-line bg-bg/60 grid h-16 w-16 place-items-center rounded-lg border font-mono text-xl font-medium tracking-tight ${
            isComingSoon ? "text-muted" : "text-accent"
          }`}
        >
          {project.visual.monogram}
        </span>
      </div>

      <span className="text-muted absolute bottom-5 left-5 font-mono text-[11px]">
        {project.visual.caption}
      </span>
      <span
        aria-hidden="true"
        className="text-muted absolute right-5 bottom-5 font-mono text-[10px]"
      >
        {isComingSoon ? "soon" : "source ↗"}
      </span>
    </div>
  );
}
