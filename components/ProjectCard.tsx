import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { BrandIcon } from "./Icons";
import { ProjectVisual } from "./ProjectVisual";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const isComingSoon = project.status === "coming-soon";

  return (
    <article
      className={`group bg-surface relative flex h-full flex-col overflow-hidden rounded-xl border transition-[border-color,box-shadow,transform] duration-200 ${
        isComingSoon
          ? "border-line border-dashed"
          : "border-line hover:border-accent/40 hover:shadow-[0_10px_30px_-18px_rgba(0,0,0,0.55)] motion-safe:hover:-translate-y-0.5"
      }`}
    >
      <ProjectVisual project={project} index={index} />

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold tracking-tight">
            {isComingSoon ? (
              project.title
            ) : (
              // The ::after overlay makes the whole card clickable.
              <Link
                href={`/projects/${project.slug}`}
                // Static export does not emit the RSC payload for dynamic
                // segments, so prefetching would only produce 404 requests.
                prefetch={false}
                className="after:absolute after:inset-0"
              >
                {project.title}
              </Link>
            )}
          </h3>
          {!isComingSoon ? (
            <ArrowUpRight
              aria-hidden="true"
              className="text-muted group-hover:text-accent mt-1 h-4 w-4 shrink-0 transition-colors"
            />
          ) : null}
        </div>

        <p className="text-muted mt-2 line-clamp-2 text-sm leading-relaxed">
          {project.summary}
        </p>

        {project.tech.length > 0 ? (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {project.tech.map((tech) => (
              <li
                key={tech}
                className="border-line bg-surface-2 text-muted rounded-md border px-2 py-0.5 font-mono text-[11px]"
              >
                {tech}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <span className="text-muted group-hover:text-accent font-mono text-[11px] transition-colors">
            {isComingSoon ? "in progress" : "view case study →"}
          </span>

          {project.links.github || project.links.demo ? (
            <div className="relative z-10 flex items-center gap-3">
              {project.links.demo ? (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} live demo`}
                  className="text-muted hover:text-accent inline-flex items-center gap-1.5 font-mono text-[11px] transition-colors"
                >
                  Demo
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}

              {project.links.github ? (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} source code on GitHub`}
                  className="text-muted hover:text-accent inline-flex items-center gap-1.5 font-mono text-[11px] transition-colors"
                >
                  <BrandIcon name="github" className="h-3.5 w-3.5" />
                  GitHub
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}
