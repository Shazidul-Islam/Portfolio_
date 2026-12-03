import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import ProjectDemo from "@/components/ProjectDemo";
import TechChips from "@/components/TechChips";
import { GitHubIcon } from "@/components/Icons";
import { getProject, projects } from "@/data/projects";

export const dynamicParams = false; // only the slugs below exist (static export)

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  props: PageProps<"/projects/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProject(slug);
  return project ? { title: project.title, description: project.summary } : {};
}

function Block({ title, children }: { title: string; children?: string }) {
  if (!children) return null;
  return (
    <section className="border-line mt-10 border-t pt-6">
      <h2 className="text-accent font-mono text-sm">{title}</h2>
      <p className="text-muted mt-3 text-lg leading-relaxed">{children}</p>
    </section>
  );
}

export default async function ProjectPage(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <article className="mx-auto max-w-[960px] px-5 py-16 sm:px-8 sm:py-24">
      <Link
        href="/#projects"
        className="text-muted hover:text-fg inline-flex items-center gap-1.5 text-sm"
      >
        <ArrowLeft size={14} aria-hidden /> All projects
      </Link>

      <p className="text-muted mt-8 font-mono text-sm">
        <span className="text-accent">GET</span> /projects/{project.slug}
        <span className="ml-3">· {project.kind}</span>
      </p>
      <h1 className="display mt-3 text-5xl sm:text-7xl" style={{ lineHeight: 1 }}>
        {project.title}
      </h1>
      <p className="text-muted mt-5 text-lg leading-relaxed">{project.summary}</p>

      <TechChips items={project.tech} className="mt-6" />

      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-accent text-accent-fg inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-medium hover:opacity-90"
          >
            Live site <ArrowUpRight size={14} aria-hidden />
          </a>
        )}
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="border-line hover:border-accent inline-flex items-center gap-2 rounded-full border px-4 py-2"
          >
            <GitHubIcon className="h-4 w-4" /> Source on GitHub
          </a>
        )}
      </div>

      <div className="mt-8">
        <ProjectDemo demoKey={project.demoKey} />
      </div>

      <Block title="the problem">{project.problem}</Block>
      <Block title="what I built">{project.built}</Block>
      <Block title="what I learned">{project.learnings}</Block>
    </article>
  );
}
