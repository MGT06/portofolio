import Link from "next/link";
import { projects } from "@/data";
import type { Project } from "@/data";
import { slugify } from "@/lib/slug";
import SectionHeading from "./SectionHeading";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="flex flex-col rounded-2xl border border-line bg-white p-6 transition-shadow hover:shadow-lg">
      <div className="flex items-center justify-between">
        <span className="font-display text-3xl font-bold text-accent/40">0{index + 1}</span>
        <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-ink">
          {project.role}
        </span>
      </div>

      <h3 className="mt-4 font-display text-xl font-semibold">{project.title}</h3>
      <p className="mt-2 flex-1 text-muted">{project.summary}</p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {project.stack.map((t, i) => (
          <li key={i} className="rounded-full bg-primary px-3 py-1 text-xs font-medium text-muted">
            {t}
          </li>
        ))}
      </ul>

      <Link
        href={`/projects/${slugify(project.title)}`}
        aria-label={`View details for ${project.title}`}
        className="mt-6 inline-flex w-fit items-center gap-2 rounded-lg bg-ink px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-accent"
      >
        View details
        <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="bg-secondary/25">
      <div className="mx-auto max-w-5xl px-5 py-20">
        <SectionHeading eyebrow="Featured work" title="Selected projects" />
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={i} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
