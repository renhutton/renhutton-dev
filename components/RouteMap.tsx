import { alternativeRoute, end, fastestRoute, mainRoads } from "@/data/pathshield-route";

const WIDTH = 720;
const HEIGHT = 480;

export default function RouteMap() {
    return (
        <figure className="my-8 font-mono">
            <div className="rounded-lg border border-border bg-background p-4 text-xs text-foreground">
                <p className="mb-6 text-center text-sm text-accent">Auckland Route Comparison</p>

                <div className="relative overflow-hidden border border-border bg-surface">
                    <svg
                        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
                        role="img"
                        aria-label="Map of two driving routes from Te Atatū to Greenlane in Auckland"
                        className="block w-full"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d={mainRoads} stroke="#374151" strokeWidth={1} />
                        <path d={fastestRoute} stroke="#4ade80" strokeWidth={7} />
                        <path d={alternativeRoute} stroke="#e5e7eb" strokeWidth={3} strokeDasharray="7 7" />
                        <circle cx={end.x} cy={end.y} r={10} fill="#0a0a0a" stroke="#4ade80" strokeWidth={5} />
                    </svg>

                    {/* Place names stay readable when the map shrinks on phones */}
                    <span className="absolute left-2 top-[42%] bg-background/80 px-1">&lt; from Te Atatū</span>
                    <span
                        className="absolute -ml-3 -translate-x-full -translate-y-1/2 bg-background/80 px-1"
                        style={{ left: `${(end.x / WIDTH) * 100}%`, top: `${(end.y / HEIGHT) * 100}%` }}
                    >
                        Greenlane
                    </span>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
                    <span className="flex items-center gap-2">
                        <span className="w-6 border-t-4 border-accent" /> Fastest route
                    </span>
                    <span className="flex items-center gap-2">
                        <span className="w-6 border-t-2 border-dashed border-foreground" /> Alternative route
                    </span>
                </div>

                <p className="mt-4 text-center text-[11px] text-muted">
                    Map data ©{" "}
                    <a
                        href="https://www.openstreetmap.org/copyright"
                        target="_blank"
                        rel="noreferrer"
                        className="underline hover:text-accent"
                    >
                        OpenStreetMap contributors
                    </a>
                </p>
            </div>

            <figcaption className="mt-2 text-sm text-muted">
                "Part of a real trip planned by the prototype. The fastest route stays on the motorway, while the alternative leaves it for Newton Road and Khyber Pass Road."
            </figcaption>
        </figure>
    );
}
