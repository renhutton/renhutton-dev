import Image from "next/image";

const scans = [
    {
        label: "Before",
        src: "/images/forensicnerf-scan-before.webp",
        alt: "An early 3D scan of a room, so smeared that objects can't be made out",
    },
    {
        label: "After",
        src: "/images/forensicnerf-scan-after.webp",
        alt: "A later 3D scan of a classroom with clear tables and computers, two evidence markers and a 2.45 m measurement",
    },
];

export default function ScanComparison() {
    return (
        <figure className="my-8 font-mono">
            <div className="rounded-lg border border-border bg-background p-4 text-xs text-foreground">
                <h2 className="mb-6 text-center text-sm text-accent">
                    Cleaning Up the Scans
                </h2>

                <div className="grid gap-4 md:grid-cols-2">
                    {scans.map(({ label, src, alt }) => (
                        <div key={label} className="border border-border bg-surface">
                            <h3 className="border-b border-border bg-accent/10 px-2 py-2 text-center font-bold text-accent">
                                {label}
                            </h3>
                            <Image
                                src={src}
                                alt={alt}
                                width={1000}
                                height={750}
                                sizes="(min-width: 768px) 340px, 100vw"
                                className="h-auto w-full"
                            />
                        </div>
                    ))}
                </div>
            </div>
            <figcaption className="mt-2 text-sm text-muted">
                "Our early scans were too messy to recognise anything. Once we cleaned them up,
                objects were clear enough to mark as evidence and measure."
            </figcaption>
        </figure>
    );
}
