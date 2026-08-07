import Image from "next/image";
import { experiences, socials } from "@/data/projects";

export default function AboutPage() {
  return (
    <main className="flex-1 px-4 pb-16 pt-16 md:px-8 md:pt-20 lg:px-16">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16 lg:items-start">
        <div className="animate-fade-up">
          <div className="relative mx-auto aspect-[1232/1332] w-full max-w-md overflow-hidden rounded-[32px] md:rounded-[40px] lg:mx-0 lg:max-w-none">
            <Image
              src="/projects/about.png"
              alt="Portrait of Reni Permadi"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 90vw, 45vw"
            />
          </div>
        </div>

        <div
          className="animate-fade-up space-y-10 md:space-y-12"
          style={{ animationDelay: "80ms" }}
        >
          <div className="space-y-5">
            <h1 className="font-serif text-2xl leading-snug text-foreground md:text-[32px] md:leading-snug">
              Hi, I&apos;m Reni Permadi, a digital designer who illustrates.
              Originally from Indonesia, currently living and working in
              Melbourne, Australia.
            </h1>
            <p className="text-base leading-relaxed text-foreground">
              I&apos;m passionate about creating delightful and engaging
              experiences, whether through digital or physical products. I help
              businesses bring their ideas to life through thoughtful,
              user-centred design.
            </p>
            <p className="text-base leading-relaxed text-muted">
              Alongside design, I also illustrate. Inspired by the small
              pleasures of everyday life, I enjoy experimenting with diverse
              visual styles and vibrant colours to create work that feels
              playful, thoughtful, and memorable.
            </p>
            <p className="text-base leading-relaxed text-muted">
              Outside of designing, I like to spend my free time climbing,
              cooking, taking photos and also working on my personal projects.
            </p>
          </div>

          <section>
            <h2 className="mb-6 font-serif text-2xl text-foreground">
              Experiences
            </h2>
            <ul className="space-y-6">
              {experiences.map((item) => (
                <li key={item.company}>
                  <h3 className="text-base font-medium text-[#333]">
                    {item.company}
                  </h3>
                  <p className="mt-1 text-base text-muted">{item.dates}</p>
                  <p className="mt-1 text-base text-muted">{item.description}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-base text-muted">
              Full CV available on request.
            </p>
          </section>

          <section>
            <h2 className="mb-5 font-serif text-2xl text-foreground">Socials</h2>
            <ul className="space-y-3">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-base font-semibold text-foreground transition hover:opacity-70"
                  >
                    <span aria-hidden>-&gt;</span>
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
