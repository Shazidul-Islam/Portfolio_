import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getProject, shippedProjects } from "@/data/projects";
import { site } from "@/data/site";
import { BrandIcon } from "@/components/Icons";
import { ProjectVisual } from "@/components/ProjectVisual";

type PageParams = { params: Promise<{ slug: string }> };

/** One static HTML file per real project. */
export function generateStaticParams() {
  return shippedProjects.map((project) => ({ slug: project.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project || project.status !== "shipped") {
    return { title: "Project not found" };
  }

  const url = `${site.url}/projects/${project.slug}/`;

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: project.title,
      description: project.summary,
    },
    twitter: {
      card: "summary",
      title: project.title,
      description: project.summary,
    },
  };
}

export default async function ProjectPage({ params }: PageParams) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project || project.status !== "shipped") {
    notFound();
  }

  const index = shippedProjects.findIndex((item) => item.slug === project.slug);

  return (
    <main id="main" className="mx-auto max-w-[900px] px-5 py-14 sm:px-8 sm:py-20">
      <Link
        href="/#projects"
        className="text-muted hover:text-accent inline-flex items-center gap-2 font-mono text-xs transition-colors"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        All projects
      </Link>

      <div className="text-muted mt-8 flex flex-wrap items-center gap-3 font-mono text-xs">
        <span className="text-accent">
          project / {String(index + 1).padStart(2, "0")}
        </span>
        <span aria-hidden="true" className="bg-line h-px w-8" />
        <span>{project.tech.join(" · ")}</span>
      </div>

      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
        {project.title}
      </h1>

      <p className="text-muted mt-4 max-w-2xl text-lg leading-relaxed text-pretty">
        {project.summary}
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        {project.links.github ? (
          <a
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="border-line bg-surface text-fg hover:border-accent/50 hover:text-accent inline-flex h-10 items-center gap-2 rounded-lg border px-4 font-mono text-xs transition-colors"
          >
            <BrandIcon name="github" className="h-3.5 w-3.5" />
            Source on GitHub
          </a>
        ) : null}

        {project.links.demo ? (
          <a
            href={project.links.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="border-line bg-surface text-fg hover:border-accent/50 hover:text-accent inline-flex h-10 items-center gap-2 rounded-lg border px-4 font-mono text-xs transition-colors"
          >
            Live demo
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        ) : null}
      </div>

      <div className="border-line mt-10 overflow-hidden rounded-xl border">
        <ProjectVisual project={project} index={index} />
      </div>

      <div className="mt-12 space-y-10">
        {project.problem ? (
          <section aria-labelledby="problem-heading">
            <h2
              id="problem-heading"
              className="text-muted font-mono text-xs tracking-wider"
            >
              <span className="text-accent">01</span> / problem
            </h2>
            <p className="text-muted mt-3 max-w-2xl leading-relaxed text-pretty">
              {project.problem}
            </p>
          </section>
        ) : null}

        {project.built ? (
          <section aria-labelledby="built-heading">
            <h2
              id="built-heading"
              className="text-muted font-mono text-xs tracking-wider"
            >
              <span className="text-accent">02</span> / what I built
            </h2>
            <p className="text-muted mt-3 max-w-2xl leading-relaxed text-pretty">
              {project.built}
            </p>
          </section>
        ) : null}

        <section aria-labelledby="stack-heading">
          <h2 id="stack-heading" className="text-muted font-mono text-xs tracking-wider">
            <span className="text-accent">03</span> / tech stack
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <li
                key={tech}
                className="border-line bg-surface text-fg rounded-md border px-2.5 py-1 font-mono text-xs"
              >
                {tech}
              </li>
            ))}
          </ul>
        </section>

        {project.learnings && project.learnings.length > 0 ? (
          <section aria-labelledby="learnings-heading">
            <h2
              id="learnings-heading"
              className="text-muted font-mono text-xs tracking-wider"
            >
              <span className="text-accent">04</span> / key learnings
            </h2>
            <ul className="mt-3 max-w-2xl space-y-3">
              {project.learnings.map((learning) => (
                <li key={learning} className="text-muted flex gap-3 leading-relaxed">
                  <span
                    aria-hidden="true"
                    className="bg-accent mt-2.5 h-1 w-1 shrink-0 rounded-full"
                  />
                  {learning}
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>

      <div className="border-line mt-14 border-t pt-6">
        <Link
          href="/#projects"
          className="text-muted hover:text-accent inline-flex items-center gap-2 font-mono text-xs transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to projects
        </Link>
      </div>
    </main>
  );
}
