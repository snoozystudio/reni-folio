import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects
    .filter((p) => p.href)
    .map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} – Reni Permadi`,
    description: project.paragraphs?.[0] ?? project.category,
  };
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <main className="flex-1 px-4 pb-16 pt-14 md:px-8 md:pt-16 lg:px-12">
      <div className="mx-auto mb-4 max-w-[1440px]">
        <Link
          href="/"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/70 text-foreground transition hover:bg-white"
          aria-label="Back to portfolio"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
            <path
              d="M11.5 4.5 7 9l4.5 4.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>

      <header className="mx-auto grid max-w-[1440px] gap-8 animate-fade-up pb-10 md:grid-cols-2 md:gap-12 md:pb-14 lg:gap-20">
        <h1 className="font-serif text-3xl leading-tight text-foreground md:text-[32px]">
          {project.title}
        </h1>
        <div className="space-y-4">
          {project.paragraphs?.map((paragraph) => (
            <p
              key={paragraph.slice(0, 40)}
              className="text-base leading-relaxed text-foreground"
            >
              {paragraph}
            </p>
          ))}
          {(project.role || project.year) && (
            <p className="pt-2 text-base font-medium text-foreground">
              {[project.role, project.year].filter(Boolean).join("  ")}
            </p>
          )}
        </div>
      </header>

      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 md:gap-8">
        {project.images?.map((src, index) => (
          <figure
            key={src}
            className="animate-fade-up relative w-full overflow-hidden rounded-[24px] md:rounded-[32px]"
            style={{ animationDelay: `${Math.min(index, 6) * 50}ms` }}
          >
            <Image
              src={src}
              alt={`${project.title} image ${index + 1}`}
              width={1920}
              height={1200}
              quality={92}
              className="h-auto w-full"
              sizes="(max-width: 1440px) 100vw, 1440px"
              unoptimized={src.endsWith(".gif")}
            />
          </figure>
        ))}
      </div>

      {project.sections && project.sections.length > 0 && (
        <div className="mx-auto mt-16 max-w-[720px] space-y-12 md:mt-20">
          {project.sections.map((section) => (
            <section key={section.heading} className="animate-fade-up">
              <h2 className="font-serif text-2xl text-foreground md:text-[28px]">
                {section.heading}
              </h2>
              <div className="mt-4 space-y-4">
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 48)}
                    className="text-base leading-relaxed text-muted"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </main>
  );
}
