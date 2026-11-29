import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { profile, projects } from "@/data";
import { slugify } from "@/lib/slug";

export const revalidate = 86400;
export const dynamicParams = false;

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: slugify(p.title) }));
}

function findProject(slug: string) {
  return projects.find((p) => slugify(p.title) === slug);
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) return {};

  const path = `/projects/${slug}`;
  const title = project.title;
  const image = { url: `/og/${slug}`, width: 1200, height: 630, alt: title };
  return {
    title,
    description: project.summary,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      siteName: profile.name,
      title: `${title} | ${profile.name}`,
      description: project.summary,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      images: [image],
    },
  };
}

const sectionTitle =
  "mb-2 font-display text-sm font-semibold uppercase tracking-widest text-accent";

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) notFound();

  return (
    <main className="bg-secondary/25">
      <div className="mx-auto max-w-2xl px-5 py-12">
        <Link
          href="/#projects"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-accent underline-offset-4 hover:underline"
        >
          <span aria-hidden="true">←</span>
          Back to projects
        </Link>

        <article className="overflow-hidden rounded-2xl border border-line bg-primary shadow-sm">
          <header className="border-b border-line bg-secondary/50 px-6 py-5">
            <p className="text-sm font-medium text-accent">
              {project.role} · {project.period}
            </p>
            <h1 className="font-display text-2xl font-bold">{project.title}</h1>
          </header>

          <div className="space-y-6 px-6 py-6">
            <section>
              <h2 className={sectionTitle}>Overview</h2>
              <p className="leading-relaxed text-muted">{project.overview}</p>
            </section>

            <section>
              <h2 className={sectionTitle}>Key features</h2>
              <ul className="list-disc space-y-1 pl-5 text-muted marker:text-accent">
                {project.features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className={sectionTitle}>Challenge</h2>
              <p className="leading-relaxed text-muted">{project.challenges}</p>
            </section>

            <section>
              <h2 className={sectionTitle}>Results</h2>
              <ul className="space-y-1 text-ink">
                {project.results.map((r, i) => (
                  <li key={i} className="flex gap-2">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    {r}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className={sectionTitle}>Tech stack</h2>
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((t, i) => (
                  <li
                    key={i}
                    className="rounded-full bg-secondary px-3 py-1 text-sm font-medium text-ink"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {project.links.length > 0 && (
            <footer className="flex flex-wrap gap-3 border-t border-line bg-white px-6 py-4">
              {project.links.map((link, i) => (
                <a
                  key={i}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className={
                    i === 0
                      ? "rounded-lg bg-ink px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-accent"
                      : "rounded-lg border border-ink/25 px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-secondary/50"
                  }
                >
                  {link.label}
                </a>
              ))}
            </footer>
          )}
        </article>
      </div>
    </main>
  );
}
