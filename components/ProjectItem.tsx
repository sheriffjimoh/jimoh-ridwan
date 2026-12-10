import Image from "next/image";
import type { Project } from "@/data/content";

export function ProjectItem({ project }: { project: Project }) {
  return (
    <article className="grid gap-6 border-t border-line py-10 md:grid-cols-12 md:gap-10">
      <div className="h-80 overflow-hidden rounded-sm border border-line md:col-span-5 md:h-[420px]">
        <Image
          src={project.image}
          alt={`${project.name} preview`}
          width={800}
          height={600}
          unoptimized
          className="h-full w-full object-cover"
        />
      </div>
      <div className="md:col-span-7">
        <p className="font-sans text-sm text-muted">
          {project.period}. {project.role}
        </p>
        <h3 className="mt-1 font-sans text-3xl font-semibold tracking-tight">{project.name}</h3>
        <p className="mt-3 max-w-prose">{project.summary}</p>
        <ul className="mt-4 max-w-prose list-disc space-y-1 pl-5 text-base text-muted marker:text-line">
          {project.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mt-4 font-sans text-sm text-muted">{project.stack.join(", ")}</p>
        <p className="mt-1 font-sans text-sm text-muted">{project.status}</p>
        {project.links.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-sans text-sm font-medium">
            {project.links.map((link) => (
              <li key={link.href}>
                <a className="text-accent underline underline-offset-4" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
