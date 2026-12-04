type Point = [x: number, y: number, z: number]; // metres: across, up, away from the camera

const evidence: { id: string; name: string; at: Point }[] = [
    { id: "01", name: "Shell Casing, Fragment", at: [1.42, 0.08, 2.91] },
    { id: "02", name: "Footprint Impression", at: [0.88, 0, 1.91] },
    { id: "03", name: "Broken Glass, Window", at: [2.88, 0.02, 1.75] },
];

// Works out where a point in the 3D scene lands on the 480 x 300 drawing
const camera = { x: 1.9, y: 3, z: -1.6, tilt: 0.61, zoom: 400 };

function project([x, y, z]: Point) {
    const up = y - camera.y;
    const away = z - camera.z;
    const depth = away * Math.cos(camera.tilt) - up * Math.sin(camera.tilt);
    const height = up * Math.cos(camera.tilt) + away * Math.sin(camera.tilt);
    return {
        x: Math.round(240 + (camera.zoom * (x - camera.x)) / depth),
        y: Math.round(190 - (camera.zoom * height) / depth),
    };
}

const line = (points: Point[]) =>
    points.map(project).map(({ x, y }) => `${x},${y}`).join(" ");

// Floor grid, one line every half metre
const grid: Point[][] = [];
for (let i = -4; i <= 16; i++) grid.push([[i / 2, 0, 0], [i / 2, 0, 8]]);
for (let i = 0; i <= 16; i++) grid.push([[-2, 0, i / 2], [8, 0, i / 2]]);

// The car: its side outline as [distance from the bumper, height]
const carSide = [
    [0, 0.3], [0, 0.7], [1, 0.95], [1.6, 1.42], [3, 1.42], [3.7, 1], [4.3, 0.95], [4.3, 0.3],
];
const carPoint = (z: number, [along, height]: number[]): Point => [1.1 + along, height, z];
const carNear = 5;
const carFar = 6.7;
const carPanels = carSide
    .slice(0, -1)
    .map((from, i) => [
        carPoint(carNear, from),
        carPoint(carFar, from),
        carPoint(carFar, carSide[i + 1]),
        carPoint(carNear, carSide[i + 1]),
    ])
    .reverse(); // furthest first, so nearer panels cover them
const carWindows = [
    [[1.3, 0.98], [1.7, 1.34], [2.2, 1.34], [2.2, 0.98]],
    [[2.3, 0.98], [2.3, 1.34], [2.95, 1.34], [3.4, 0.98]],
];
const wheel = (middle: number) =>
    Array.from({ length: 20 }, (_, i) => {
        const angle = (i / 20) * 2 * Math.PI;
        return carPoint(carNear, [middle + 0.32 * Math.cos(angle), 0.32 + 0.32 * Math.sin(angle)]);
    });

// Chalk outline on the floor, starting at the left foot
const outline: Point[] = [
    [2.3, 2.81], [2.42, 2.81], [2.46, 3.55], [2.54, 3.55], [2.66, 2.86], [2.79, 2.88], [2.72, 3.7],
    [2.72, 4], [2.95, 3.75], [3.03, 3.83], [2.76, 4.25], [2.56, 4.3], [2.63, 4.42], [2.64, 4.6],
    [2.56, 4.75], [2.44, 4.75], [2.36, 4.6], [2.37, 4.42], [2.44, 4.3], [2.27, 4.25], [2, 4.5], [1.94, 4.4], [2.25, 4], [2.28, 3.7],
].map(([x, z]) => [x, 0, z]);

const measureFrom = project(evidence[1].at);
const measureTo = project(outline[0]);

// Toolbar icons, in order: select, move, measure, crop, mark evidence
const tools = [
    "M4 4l6 16 2.5-7L20 10z",
    "M12 3v18M3 12h18",
    "M4 20L20 4M4 14v6h6M14 4h6v6",
    "M7 2v15h15M2 7h15v15",
    "M12 22c5-6 7-9 7-12a7 7 0 10-14 0c0 3 2 6 7 12zM12 12a2 2 0 100-4 2 2 0 000 4z",
];

export default function ViewerMockup() {
    return (
        <figure className="my-8 font-mono">
            <div className="rounded-lg border border-border bg-background p-4 text-xs text-foreground">
                <h2 className="mb-6 text-center text-sm text-accent">ForensicNeRF Viewer UI Mockup</h2>

                {/* A drawing of the app. Its buttons can't be clicked. */}
                <div className="overflow-hidden rounded-lg border border-border bg-surface text-[11px]">
                    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b border-border px-3 py-2">
                        <span className="text-xs font-bold text-accent">ForensicNeRF</span>
                        <span className="order-last flex w-full justify-between rounded-full bg-background p-1 md:order-none md:w-auto">
                            <span className="rounded-full bg-accent/20 px-2 py-1 text-accent md:px-3">Orbit</span>
                            <span className="px-2 py-1 md:px-3">Measure</span>
                            <span className="px-2 py-1 md:px-3">Annotate</span>
                            <span className="px-2 py-1 md:px-3">Compare</span>
                        </span>
                        <span className="flex items-center gap-3">
                            <span className="rounded border border-accent px-3 py-1">Export</span>
                            <span className="rounded-full border border-accent px-1.5 py-1 text-accent">RH</span>
                        </span>
                    </div>

                    <div className="md:flex">
                        <div className="flex gap-2 border-b border-border p-2 md:flex-col md:border-b-0 md:border-r">
                            {tools.map((icon, i) => (
                                <svg
                                    key={icon}
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                    className={`h-7 w-7 rounded p-1.5 ${i === 0 ? "bg-accent/20 text-accent" : "text-muted"}`}
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                    strokeLinejoin="round"
                                >
                                    <path d={icon} />
                                </svg>
                            ))}
                        </div>

                        <div className="relative min-w-0 flex-1 bg-background">
                            <svg
                                viewBox="0 0 480 300"
                                role="img"
                                aria-label="A 3D scene with a car, a body outline, three evidence markers and a 1.68 metre measurement"
                                className="block h-full w-full"
                                preserveAspectRatio="xMidYMid slice"
                                fill="none"
                                strokeLinejoin="round"
                            >
                                {grid.map((points, i) => (
                                    <polyline key={i} points={line(points)} stroke="#1f2937" />
                                ))}

                                <polygon points={line(outline)} stroke="#e5e7eb" strokeWidth={2} />

                                <g fill="#111111" stroke="#4ade80" strokeOpacity={0.6} strokeWidth={1.5}>
                                    {carPanels.map((panel, i) => (
                                        <polygon key={i} points={line(panel)} />
                                    ))}
                                    <polygon points={line(carSide.map((p) => carPoint(carNear, p)))} />
                                    {carWindows.map((pane, i) => (
                                        <polygon key={i} points={line(pane.map((p) => carPoint(carNear, p)))} />
                                    ))}
                                    <polygon points={line(wheel(0.8))} />
                                    <polygon points={line(wheel(3.5))} />
                                </g>

                                <line
                                    x1={measureFrom.x}
                                    y1={measureFrom.y}
                                    x2={measureTo.x}
                                    y2={measureTo.y}
                                    stroke="#f87171"
                                    strokeWidth={2}
                                    strokeDasharray="6 4"
                                />
                                <g
                                    transform={`translate(${(measureFrom.x + measureTo.x) / 2} ${(measureFrom.y + measureTo.y) / 2})`}
                                >
                                    <rect x={-26} y={-9} width={52} height={18} rx={4} fill="#f87171" />
                                    <text y={4} textAnchor="middle" fontSize={12} fill="#0a0a0a">1.68 m</text>
                                </g>

                                {evidence.map(({ id, at }) => {
                                    const { x, y } = project(at);
                                    return (
                                        <g key={id} transform={`translate(${x} ${y})`}>
                                            <circle r={11} fill="#0a0a0a" stroke="#4ade80" strokeWidth={1.5} />
                                            <text y={4} textAnchor="middle" fontSize={11} fill="#4ade80">{id}</text>
                                        </g>
                                    );
                                })}
                            </svg>
                        </div>

                        <div className="border-t border-border md:w-48 md:border-l md:border-t-0">
                            <div className="flex border-b border-border text-center">
                                <span className="flex-1 border-b-2 border-accent py-2 text-accent">Evidence</span>
                                <span className="flex-1 py-2 text-muted">Scan Info</span>
                            </div>
                            {evidence.map(({ id, name, at: [x, y, z] }) => (
                                <div key={id} className="flex gap-2 border-b border-border px-3 py-3 last:border-b-0">
                                    <span className="text-accent">{id}</span>
                                    <span>
                                        {name}
                                        <span className="mt-1 block text-[10px] text-muted">
                                            X {x.toFixed(2)} Y {y.toFixed(2)} Z {z.toFixed(2)}
                                        </span>
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <figcaption className="mt-2 text-sm text-muted">
                "Investigators need to see each piece of evidence and exactly where it was found. I
                designed the viewer to keep the 3D scene and the evidence list side by side."
            </figcaption>
        </figure>
    );
}
