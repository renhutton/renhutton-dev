import { Fragment } from "react";
import { Arrow, Members } from "@/components/ClassDiagram";

// In order: each arrow leads to the next app in the list
const apps = [
    {
        name: "Phone App",
        tools: "Kotlin, ARCore",
        steps: ["record video", "log phone position", "send to PC"],
        arrow: "video and positions",
    },
    {
        name: "PC App",
        tools: "Python, Nerfstudio",
        steps: ["drop blurry frames", "line up frames", "build 3D scene", "crop stray parts"],
        arrow: "3D scene",
    },
    {
        name: "Viewer App",
        tools: "Unity, C#",
        steps: ["explore scene", "mark evidence", "measure distances", "export report"],
    },
];

export default function PipelineDiagram() {
    return (
        <figure className="my-8 font-mono">
            <div className="rounded-lg border border-border bg-background p-4 text-xs text-foreground">
                <h2 className="mb-6 text-center text-sm text-accent">
                    From Phone Video to 3D Scene
                </h2>

                <div className="grid md:grid-cols-[1fr_4.5rem_1fr_4.5rem_1fr]">
                    {apps.map(({ name, tools, steps, arrow }) => (
                        <Fragment key={name}>
                            <div className="border border-border bg-surface text-[11px]">
                                <h3 className="border-b border-border bg-accent/10 px-2 py-2 text-center text-xs font-bold text-accent">
                                    {name}
                                </h3>
                                <p className="border-b border-border px-2 py-2 text-center text-muted">
                                    {tools}
                                </p>
                                <Members symbol=">" items={steps} />
                            </div>
                            {arrow && <Arrow direction="right" place="" label={arrow} />}
                        </Fragment>
                    ))}
                </div>
            </div>
            <figcaption className="mt-2 text-sm text-muted">
                "Our first scans were blurry and full of stray fragments. We fixed this by using
                COLMAP to line up the video frames, then cropping out anything outside the area
                that was filmed."
            </figcaption>
        </figure>
    );
}
