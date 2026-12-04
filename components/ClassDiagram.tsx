import { Fragment } from "react";

type Direction = "right" | "down" | "left";

interface ClassBox {
    name: string;
    fields: string[];
    methods: string[];
    place: string; // where the box sits on wide screens
    arrow?: {
        direction: Direction; // on phones every arrow points down
        place: string;
        label?: string;
        dashed?: boolean;
    };
}

// In order: each arrow leads to the next box in the list
const classes: ClassBox[] = [
    {
        name: "CameraInput",
        fields: ["camera_model", "frame"],
        methods: ["capture_frame()", "stop_capture()"],
        place: "md:col-start-1 md:row-start-1",
        arrow: {
            direction: "right",
            place: "md:col-start-2 md:row-start-1",
            label: "captures image",
        },
    },
    {
        name: "HandTracking",
        fields: ["landmarks", "detection_conf"],
        methods: ["detect_hand()", "get_landmarks()"],
        place: "md:col-start-3 md:row-start-1",
        arrow: {
            direction: "right",
            place: "md:col-start-4 md:row-start-1",
            label: "tracks hand landmarks",
        },
    },
    {
        name: "GestureRecognition",
        fields: ["gesture_model", "gesture_type"],
        methods: ["assign_gesture()", "map_gesture()"],
        place: "md:col-start-5 md:row-start-1",
        arrow: {
            direction: "down",
            place: "md:col-start-5 md:row-start-2",
            label: "gesture recognized",
        },
    },
    {
        name: "CursorControls",
        fields: ["mapped_gesture"],
        methods: ["move_cursor()", "click()", "drag()", "scroll()"],
        place: "md:col-start-5 md:row-start-3",
        arrow: {
            direction: "left",
            place: "md:col-start-4 md:row-start-3",
            label: "UI elements",
            dashed: true,
        },
    },
    {
        name: "MotionSmoothing",
        fields: ["cursor_position", "smoothing_conf"],
        methods: ["smoothing_fact()"],
        place: "md:col-start-3 md:row-start-3",
        arrow: {
            direction: "left",
            place: "md:col-start-2 md:row-start-3",
            dashed: true,
        },
    },
    {
        name: "UISnapping",
        fields: ["clickable_elements"],
        methods: ["detect_element()", "snap_cursor()"],
        place: "md:col-start-1 md:row-start-3",
    },
];

export function Members({ symbol, items }: { symbol: string; items: string[] }) {
    return (
        <ul className="px-3 py-2 space-y-1">
            {items.map((item) => (
                <li key={item}>
                    <span className="text-accent">{symbol}</span> {item}
                </li>
            ))}
        </ul>
    );
}

export function Arrow({ direction, place, label, dashed }: NonNullable<ClassBox["arrow"]>) {
    const line = `border-accent ${dashed ? "border-dashed" : ""}`;

    return (
        <div className={`text-[11px] leading-tight text-muted ${place}`}>
            {/* Vertical arrow */}
            <div className={`relative h-12 ${direction === "down" ? "" : "md:hidden"}`}>
                <span className={`absolute left-1/2 inset-y-0 border-l ${line}`} />
                <span className="absolute left-1/2 bottom-0.5 -ml-[3.5px] h-2 w-2 rotate-45 border-b border-r border-accent" />
                <span className="absolute left-1/2 right-0 top-1/2 -translate-y-1/2 pl-3">
                    {label}
                </span>
            </div>

            {/* Horizontal arrow, wide screens only */}
            {direction !== "down" && (
                <div className="relative hidden h-full md:block">
                    <span className={`absolute inset-x-0 top-1/2 border-t ${line}`} />
                    <span
                        className={`absolute top-1/2 -mt-[3.5px] h-2 w-2 rotate-45 border-accent ${direction === "right" ? "right-0.5 border-t border-r" : "left-0.5 border-b border-l"
                            }`}
                    />
                    <span className="absolute inset-x-1 bottom-1/2 pb-2 text-center">
                        {label}
                    </span>
                </div>
            )}
        </div>
    );
}

export default function ClassDiagram() {
    return (
        <figure className="my-8 rounded-lg border border-border bg-background p-4 font-mono text-xs text-foreground">
            <figcaption className="mb-6 text-center text-sm text-accent">
                Gesture Recognition System Class Diagram
            </figcaption>

            <div className="grid md:grid-cols-[1fr_4.5rem_1fr_4.5rem_1fr]">
                {classes.map(({ name, fields, methods, place, arrow }) => (
                    <Fragment key={name}>
                        <div className={`border border-border bg-surface ${place}`}>
                            <h3 className="border-b border-border bg-accent/10 px-2 py-2 text-center font-bold text-accent">
                                {name}
                            </h3>
                            <Members symbol="-" items={fields} />
                            <div className="border-t border-border" />
                            <Members symbol="+" items={methods} />
                        </div>
                        {arrow && <Arrow {...arrow} />}
                    </Fragment>
                ))}
            </div>
        </figure>
    );
}
