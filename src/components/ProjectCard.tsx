"use client";

import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { ImageCarousel } from "@/components/ImageCarousel";

export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const media = project.carousel?.length ? (
    <ImageCarousel
      images={project.carousel}
      alt={project.title}
      priority={index < 3}
    />
  ) : (
    <div className="relative aspect-[5/4] w-full overflow-hidden rounded-[28px] md:rounded-[40px]">
      <Image
        src={project.cover}
        alt={project.title}
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        quality={92}
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        priority={index < 3}
      />
    </div>
  );

  const content = (
    <>
      {media}
      <div className="mt-4 text-center">
        <h3 className="text-base font-medium text-foreground">{project.title}</h3>
        <p className="mt-0.5 text-base font-medium text-muted-soft">
          {project.category}
        </p>
      </div>
    </>
  );

  const className =
    "group block animate-fade-up outline-none focus-visible:ring-2 focus-visible:ring-foreground/30 focus-visible:ring-offset-4 focus-visible:ring-offset-background";

  if (project.href) {
    return (
      <Link
        href={project.href}
        className={className}
        style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
      >
        {content}
      </Link>
    );
  }

  return (
    <div
      className={className}
      style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
    >
      {content}
    </div>
  );
}
