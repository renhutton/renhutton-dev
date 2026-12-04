import Image from "next/image";
import { codeToTokens } from "shiki";
import TypedCode from "@/components/TypedCode";
import GestureTable from "@/components/GestureTable";
import ClassDiagram from "@/components/ClassDiagram";
import ConfusionMatrix from "@/components/ConfusionMatrix";
import { CaseMockup, ScreenMountMockup } from "@/components/HardwareMockups";
import AppMockup from "@/components/AppMockup";
import RouteMap from "@/components/RouteMap";
import SystemDiagram from "@/components/SystemDiagram";
import DatabaseShowcase from "@/components/DatabaseShowcase";
import PipelineDiagram from "@/components/PipelineDiagram";
import ScanComparison from "@/components/ScanComparison";
import CaseDatabase from "@/components/CaseDatabase";
import ViewerMockup from "@/components/ViewerMockup";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import { projects } from "@/data/projects";

// Tells Next.js which project pages to build
export function generateStaticParams() {
    return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const project = projects.find((p) => p.slug === slug);

    if (!project) notFound();

    // Colour the code the way VS Code does
    const highlighted =
        project.snippet &&
        (await codeToTokens(project.snippet.code, {
            lang: project.snippet.lang,
            theme: "monokai",
        }));


    return (
        <main>
            <Nav />
            <article className="max-w-3xl mx-auto px-6 pt-32 pb-24">
                <Link href="/#projects" className="font-mono text-sm text-muted hover:text-accent">
                    &lt; back to projects
                </Link>

                <h1 className="font-mono text-3xl text-foreground mt-8 mb-6">
                    {project.title}
                </h1>
                <div className="flex flex-wrap gap-2 font-mono text-xs my-8">
                    {project.tech.map((t) => (
                        <span key={t} className="px-2 py-1 border border-border text-muted">
                            {t}
                        </span>
                    ))}

                </div>

                <div className="flex gap-4 font-mono text-sm text-accent mb-8">
                    {project.githubUrl && (
                        <a href={project.githubUrl} target="_blank" rel="noreferrer">[github]</a>
                    )}
                </div>
                {project.rundown.map((paragraph) => (
                    <p key={paragraph} className="text-muted md:text-justify leading-relaxed mb-4">
                        {paragraph}
                    </p>
                ))}
                {project.snippet && highlighted && (
                    <figure className="my-8">
                        <TypedCode
                            file={project.snippet.file}
                            lines={highlighted.tokens}
                        />
                        <figcaption className="font-mono text-sm text-muted mt-2">
                            "{project.snippet.caption}"
                        </figcaption>
                    </figure>
                )}
                {project.slug === "hands-on" && (
                    <>
                        <GestureTable />
                        <ClassDiagram />
                        <ConfusionMatrix />
                        <CaseMockup />
                        <ScreenMountMockup />
                    </>
                )}
                {project.slug === "pathshield" && (
                    <>
                        <AppMockup />
                        <RouteMap />
                        <SystemDiagram />
                        <DatabaseShowcase />
                    </>
                )}
                {project.slug === "forensicnerf" && (
                    <>
                        <ViewerMockup />
                        <PipelineDiagram />
                        <ScanComparison />
                        <CaseDatabase />
                    </>
                )}
                {project.images?.map((image) => (
                    <figure key={image.src} className="my-8">
                        <Image
                            src={image.src}
                            alt={image.caption}
                            width={900}
                            height={600}
                            className="w-full h-auto bg-white p-4"
                        />
                        <figcaption className="font-mono text-sm text-muted mt-2">
                            "{image.caption}"
                        </figcaption>
                    </figure>
                ))}

                {project.learnt && (
                    <section className="mt-12">
                        <h2 className="font-mono text-xl text-foreground mb-4">
                            <span className="text-accent">&gt;</span> What I learnt
                        </h2>
                        {project.learnt.map((paragraph) => (
                            <p key={paragraph} className="text-muted md:text-justify leading-relaxed mb-4">
                                {paragraph}
                            </p>
                        ))}
                    </section>
                )}
            </article>
        </main>
    );
}