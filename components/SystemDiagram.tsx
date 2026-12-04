import { Arrow, Members } from "@/components/ClassDiagram";

// "place" is where each box sits on wide screens. On phones they stack in this order.
const classes = [
    {
        name: "Routes",
        fields: ["main_bp"],
        methods: ["register()", "login()", "map_view()"],
        place: "md:col-start-3 md:row-start-1",
    },
    {
        name: "User",
        fields: ["id", "username", "email", "password"],
        methods: [],
        place: "md:col-start-1 md:row-start-1",
        link: "Routes saves accounts",
    },
    {
        name: "RouteData",
        fields: ["id", "start_point", "end_point", "travel_mode"],
        methods: [],
        place: "md:col-start-5 md:row-start-1",
        link: "Routes saves searches",
    },
    {
        name: "RoutesAI",
        fields: ["start_address", "end_address"],
        methods: ["generate_route()", "get_route_map()"],
        place: "md:col-start-3 md:row-start-3",
        link: "Routes sends addresses",
    },
    {
        name: "TrafficModel",
        fields: ["severity", "adt"],
        methods: ["predict()"],
        place: "md:col-start-1 md:row-start-3",
        link: "RoutesAI loads model",
    },
    {
        name: "CostCalculator",
        fields: ["fuel_prices", "toll_roads"],
        methods: ["calculate_fuel_cost()", "estimate_toll_costs()"],
        place: "md:col-start-5 md:row-start-3",
        link: "RoutesAI estimates cost",
    },
];

// The arrows between the boxes, wide screens only
const arrows = [
    { direction: "left", label: "saves accounts", place: "md:col-start-2 md:row-start-1" },
    { direction: "right", label: "saves searches", place: "md:col-start-4 md:row-start-1" },
    { direction: "down", label: "sends addresses", place: "md:col-start-3 md:row-start-2" },
    { direction: "left", label: "loads model", place: "md:col-start-2 md:row-start-3" },
    { direction: "right", label: "estimates cost", place: "md:col-start-4 md:row-start-3" },
] as const;

export default function SystemDiagram() {
    return (
        <figure className="my-8 rounded-lg border border-border bg-background p-4 font-mono text-xs text-foreground">
            <figcaption className="mb-6 text-center text-sm text-accent">
                PathShield System Class Diagram
            </figcaption>

            <div className="grid gap-y-4 md:gap-y-0 md:grid-cols-[1fr_4.5rem_1fr_4.5rem_1fr]">
                {classes.map(({ name, fields, methods, place, link }) => (
                    <div key={name} className={`min-w-0 ${place}`}>
                        {link && <p className="mb-1 text-muted md:hidden">&gt; {link}</p>}
                        <div className="border border-border md:h-full bg-surface text-[11px]">
                            <h3 className="border-b border-border bg-accent/10 px-2 py-2 text-center text-xs font-bold text-accent">
                                {name}
                            </h3>
                            <Members symbol="-" items={fields} />
                            {methods.length > 0 && (
                                <>
                                    <div className="border-t border-border" />
                                    <Members symbol="+" items={methods} />
                                </>
                            )}
                        </div>
                    </div>
                ))}
                {arrows.map(({ place, ...arrow }) => (
                    <Arrow key={place} {...arrow} place={`hidden md:block ${place}`} />
                ))}
            </div>
        </figure>
    );
}
