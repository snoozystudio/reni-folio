import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <main className="flex-1 px-4 pb-10 pt-16 md:px-8 md:pt-20 lg:px-12">
      <header className="mx-auto mb-12 max-w-3xl animate-fade-up text-center md:mb-16">
        <h1 className="font-serif text-3xl leading-tight text-foreground md:text-5xl md:leading-[1.2]">
          Selected work of Reni Permadi
        </h1>
        <p className="mt-3 text-base text-muted md:mt-4">
          Multi-disciplinary designer with focus on Digital design &amp;
          illustrations.
        </p>
      </header>

      <section
        className="mx-auto grid max-w-[1700px] grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-14"
        aria-label="Selected work"
      >
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </section>
    </main>
  );
}
