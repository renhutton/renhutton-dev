import Link from "next/link";
import SectionHeading from "./SectionHeading";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="max-w-5xl mx-auto px-6 py-24">
      <SectionHeading number="02" title="projects" />

      <div className="space-y-6">
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="group block border border-border bg-surface/50 p-6 hover:border-accent transition-colors"
          >
            <h3 className="font-mono text-lg text-foreground group-hover:text-accent transition-colors mb-3">
              {project.title}
            </h3>
            <p className="text-muted leading-relaxed mb-4">{project.summary}</p>
            <span className="font-mono text-xs text-accent">read more &gt;</span>
          </Link>
        ))}
      </div>
    </section>
  );
}