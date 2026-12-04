import type { ReactNode } from "react";

// Shared styles for the drawings
const BODY = "fill-surface stroke-accent"; // solid parts
const HOLE = "fill-background stroke-accent"; // holes and cut-outs

// Centres of the hexagon ventilation holes
const FRONT_VENTS = [
    [78, 65], [78, 81], [93, 73], [108, 65], [108, 81],
    [228, 65], [228, 81], [243, 73], [258, 65], [258, 81],
];
const SIDE_VENTS = [
    [52, 34], [52, 50], [67, 42], [82, 34], [82, 50], [97, 42],
    [112, 34], [112, 50], [127, 42], [142, 34], [142, 50],
];

function Hexagon({ x, y, r = 8 }: { x: number; y: number; r?: number }) {
    const h = r * 0.87;
    return (
        <polygon
            className={HOLE}
            points={`${x - r},${y} ${x - r / 2},${y - h} ${x + r / 2},${y - h} ${x + r},${y} ${x + r / 2},${y + h} ${x - r / 2},${y + h}`}
        />
    );
}

function Screw({ x, y }: { x: number; y: number }) {
    return (
        <>
            <Hexagon x={x} y={y} r={11} />
            <circle className={HOLE} cx={x} cy={y} r={6} />
            <path className="stroke-accent" d={`M${x - 3} ${y}h6M${x} ${y - 3}v6`} />
        </>
    );
}

// A label, with a line leading to a dot on the part it describes
function Note({
    x,
    y,
    lines,
    path,
    dot,
    anchor = "middle",
}: {
    x: number;
    y: number;
    lines: string[];
    path: string;
    dot: [number, number];
    anchor?: "start" | "middle";
}) {
    return (
        <>
            <path className="fill-none stroke-muted" d={path} />
            <circle className="fill-accent" cx={dot[0]} cy={dot[1]} r={2.5} />
            <text x={x} y={y} textAnchor={anchor} className="fill-foreground text-[11px]">
                {lines.map((line, i) => (
                    <tspan key={line} x={x} dy={i === 0 ? 0 : 14}>
                        {line}
                    </tspan>
                ))}
            </text>
        </>
    );
}

function Size({ x, y, text }: { x: number; y: number; text: string }) {
    return (
        <text x={x} y={y} textAnchor="middle" className="fill-accent text-[11px] font-bold">
            {text}
        </text>
    );
}

function View({
    title,
    height,
    className = "",
    children,
}: {
    title: string;
    height: number;
    className?: string;
    children: ReactNode;
}) {
    return (
        <div className={className}>
            <h3 className="mb-2 text-center text-xs font-bold text-accent">{title}</h3>
            <svg viewBox={`0 0 336 ${height}`} className="w-full">
                {children}
            </svg>
        </div>
    );
}

function Mockup({ title, children }: { title: string; children: ReactNode }) {
    return (
        <figure className="my-8 rounded-lg border border-border bg-background p-4 font-mono text-foreground">
            <figcaption className="mb-6 text-center text-sm text-accent">{title}</figcaption>
            <div className="grid gap-x-4 gap-y-8 md:grid-cols-2">{children}</div>
        </figure>
    );
}

function SideOfCase({ y }: { y: number }) {
    return (
        <>
            <rect className={BODY} x={20} y={y} width={295} height={131} rx={15} />
            {SIDE_VENTS.map(([vx, vy]) => (
                <Hexagon key={`${vx}-${vy}`} x={vx} y={vy + y} />
            ))}
        </>
    );
}

export function CaseMockup() {
    return (
        <Mockup title="Low Fidelity Hardware Mock-up: Raspberry Pi Case">
            <View title="Case Back" height={192}>
                <rect className={BODY} x={70} y={40} width={222} height={104} rx={8} />
                <rect className={HOLE} x={100} y={69} width={47} height={46} />
                <rect className={HOLE} x={157} y={69} width={47} height={46} />
                <rect className={HOLE} x={214} y={84} width={47} height={31} />
                <Note
                    x={168}
                    y={14}
                    lines={["Three port holes for the Raspberry Pi cables"]}
                    path="M123 20V73"
                    dot={[123, 73]}
                />
                <path className="stroke-accent" d="M56 40V144M52 40h8M52 144h8" />
                <Size x={28} y={96} text="H: 4cm" />
                <path className="stroke-accent" d="M70 158H292M70 154v8M292 154v8" />
                <Size x={181} y={178} text="W: 6cm" />
            </View>

            <View title="Case Front" height={192}>
                <rect className={BODY} x={57} y={40} width={222} height={104} rx={8} />
                {FRONT_VENTS.map(([x, y]) => (
                    <Hexagon key={`${x}-${y}`} x={x} y={y} />
                ))}
                <rect className={HOLE} x={146} y={75} width={44} height={14} />
                <rect className={HOLE} x={146} y={119} width={44} height={25} />
                <Note
                    x={168}
                    y={14}
                    lines={["Holes for Raspberry Pi ventilation"]}
                    path="M243 20V73"
                    dot={[243, 73]}
                />
                <Note
                    x={84}
                    y={170}
                    lines={["Hole for case lid to", "clip into bottom"]}
                    path="M152 82H128V157"
                    dot={[152, 82]}
                />
                <Note
                    x={252}
                    y={170}
                    lines={["Port hole for Raspberry", "Pi cable outlet"]}
                    path="M182 132V150H210V157"
                    dot={[182, 132]}
                />
            </View>

            <View title="Case Bottom" height={424} className="md:row-span-2">
                <rect className={BODY} x={40} y={10} width={222} height={295} rx={18} />
                {[95, 117, 139, 161, 183, 205].map((y) => (
                    <rect key={y} className={HOLE} x={85} y={y} width={131} height={15} rx={7.5} />
                ))}
                <Screw x={64} y={114} />
                <Screw x={238} y={114} />
                <Screw x={64} y={280} />
                <Screw x={238} y={280} />
                <rect className={HOLE} x={128} y={279} width={47} height={26} />
                <path className="stroke-accent" d="M278 10V305M274 10h8M274 305h8" />
                <Size x={309} y={161} text="L: 9cm" />
                <path className="stroke-accent" d="M40 319H262M40 315v8M262 315v8" />
                <Size x={151} y={338} text="W: 6cm" />
                <Note
                    x={34}
                    y={368}
                    anchor="start"
                    lines={["Screw standoffs and screw holes to hold", "the Raspberry Pi hat up off the ground"]}
                    path="M56 280H24V364H30"
                    dot={[56, 280]}
                />
                <Note
                    x={34}
                    y={404}
                    anchor="start"
                    lines={["Grates in the bottom below the Raspberry", "Pi hat for cooling and ventilation"]}
                    path="M92 168H12V400H30"
                    dot={[92, 168]}
                />
            </View>

            <View title="Case Left Side" height={204}>
                <SideOfCase y={40} />
                {[43, 90, 137].map((x) => (
                    <g key={x}>
                        <rect className={HOLE} x={x} y={116} width={46} height={30} rx={13} />
                        <rect className={HOLE} x={x + 9} y={124} width={28} height={14} rx={4} />
                    </g>
                ))}
                <Note
                    x={168}
                    y={14}
                    lines={["Holes for Raspberry Pi ventilation"]}
                    path="M127 20V82"
                    dot={[127, 82]}
                />
                <Note
                    x={168}
                    y={196}
                    lines={["Cable holes for C-Type and HDMI"]}
                    path="M113 131V183"
                    dot={[113, 131]}
                />
            </View>

            <View title="Case Right Side" height={148}>
                <SideOfCase y={8} />
            </View>
        </Mockup>
    );
}

export function ScreenMountMockup() {
    return (
        <Mockup title="Low Fidelity Hardware Mock-up: TFT Screen Mount">
            <View title="TFT Screen Mount Back" height={252}>
                <rect className={BODY} x={69} y={8} width={198} height={176} rx={10} />
                {[[81, 20], [255, 20], [81, 172], [255, 172]].map(([x, y]) => (
                    <circle key={`${x}-${y}`} className={HOLE} cx={x} cy={y} r={5} />
                ))}
                <Note
                    x={168}
                    y={218}
                    lines={["Screw holes for mounting to screen"]}
                    path="M255 172V205"
                    dot={[255, 172]}
                />
            </View>

            <View title="TFT Screen Floor Mount" height={252}>
                <polygon className={BODY} points="122,30 130,14 154,8 176,14 184,30 214,154 122,154" />
                <rect className={BODY} x={93} y={154} width={150} height={30} rx={8} />
                <circle className={HOLE} cx={153} cy={33} r={9} />
                <Note
                    x={210}
                    y={218}
                    lines={["Bolt hole for back of", "monitor mount connection"]}
                    path="M153 33H262V205"
                    dot={[153, 33]}
                />
            </View>

            <View title="TFT Mount Front" height={252}>
                <polygon
                    className={BODY}
                    points="175,8 191,8 191,33 205,33 205,8 222,8 232,137 164,137"
                />
                <rect className={BODY} x={130} y={137} width={133} height={41} rx={6} />
                {/* Bolt */}
                <rect className={BODY} x={79} y={15} width={53} height={9} />
                <rect className={BODY} x={73} y={11} width={6} height={17} />
                <path className="fill-none stroke-accent" strokeDasharray="3 3" d="M132 19.5H172" />
                <Note
                    x={168}
                    y={218}
                    lines={["Bolt goes through this bracket", "once the top is in place"]}
                    path="M100 19.5V205"
                    dot={[100, 19.5]}
                />
            </View>

            <View title="TFT Screen Side" height={252}>
                <polygon className={BODY} points="154,86 183,137 133,165 116,161 110,142 114,132" />
                <rect
                    className={BODY}
                    x={-8}
                    y={-98}
                    width={16}
                    height={196}
                    rx={4}
                    transform="translate(170 97) rotate(-29.5)"
                />
                <circle className={HOLE} cx={128} cy={145} r={7} />
                <Note
                    x={84}
                    y={218}
                    lines={["Bolt for connecting", "screen to monitor", "floor mount"]}
                    path="M128 145H84V205"
                    dot={[128, 145]}
                />
                <Note
                    x={262}
                    y={218}
                    lines={["Screen will screw", "onto this face of", "monitor stand"]}
                    path="M179 97H262V205"
                    dot={[179, 97]}
                />
            </View>
        </Mockup>
    );
}
