import type { ReactNode } from "react";
import { alternativeRoute, end, fastestRoute, mainRoads } from "@/data/pathshield-route";

// One screen of the app, inside a small browser window
function Screen({ step, title, path, children }: {
    step: number;
    title: string;
    path: string;
    children: ReactNode;
}) {
    return (
        <div>
            <h3 className="mb-2 text-center">
                <span className="text-accent">{step}.</span> {title}
            </h3>
            <div className="overflow-hidden rounded-lg border border-border bg-surface">
                <div className="flex items-center gap-1.5 border-b border-border px-3 py-2">
                    <span className="h-2 w-2 rounded-full bg-[#ff5f56]" />
                    <span className="h-2 w-2 rounded-full bg-[#ffbd2e]" />
                    <span className="h-2 w-2 rounded-full bg-[#27c93f]" />
                    <span className="ml-2 text-[11px] text-muted">{path}</span>
                </div>
                <div className="relative flex h-64 flex-col items-center justify-center gap-2.5 px-8 text-center">
                    {children}
                </div>
            </div>
        </div>
    );
}

// Drawings of the app's text boxes and buttons. They can't be clicked.
function Field({ children }: { children: ReactNode }) {
    return (
        <span className="w-full rounded-full border border-accent/40 bg-background px-4 py-2 text-left text-muted">
            {children}
        </span>
    );
}

function Button({ children }: { children: ReactNode }) {
    return (
        <span className="w-full rounded-full bg-accent px-4 py-2 font-bold text-background">
            {children}
        </span>
    );
}

export default function AppMockup() {
    return (
        <figure className="my-8 font-mono">
            <div className="rounded-lg border border-border bg-background p-4 text-xs text-foreground">
                <p className="mb-6 text-center text-sm text-accent">PathShield UI Mockup</p>

                <div className="grid gap-6 md:grid-cols-2">
                    <Screen step={1} title="Log in" path="/login">
                        <p className="text-sm font-bold">Welcome to PathShield!</p>
                        <p className="mb-1 text-[11px] text-muted">
                            Login to access your personalized AI-powered route planning.
                        </p>
                        <Field>Email</Field>
                        <Field>Password</Field>
                        <Button>Login</Button>
                    </Screen>

                    <Screen step={2} title="Choose an option" path="/dashboard">
                        <p className="text-sm font-bold">Hello, user</p>
                        <p className="mb-1 text-[11px] text-muted">Welcome back to your dashboard!</p>
                        <Button>View Map</Button>
                        <Button>Preferences</Button>
                        <span className="w-full rounded-full border border-red-400 px-4 py-2 font-bold text-red-400">
                            Logout
                        </span>
                    </Screen>

                    <Screen step={3} title="Enter a trip" path="/map">
                        <p className="mb-1 text-sm font-bold">Find Your Path</p>
                        <Field>Starting point</Field>
                        <Field>Destination</Field>
                        <Field>
                            <span className="flex justify-between">
                                Car <span className="text-accent">v</span>
                            </span>
                        </Field>
                        <Button>Generate Route</Button>
                    </Screen>

                    <Screen step={4} title="Compare the routes" path="/map">
                        <svg
                            viewBox="0 0 720 480"
                            preserveAspectRatio="xMidYMid slice"
                            aria-hidden="true"
                            className="absolute inset-0 h-full w-full"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d={mainRoads} stroke="#374151" strokeWidth={1.5} />
                            <path d={fastestRoute} stroke="#4ade80" strokeWidth={9} />
                            <path d={alternativeRoute} stroke="#e5e7eb" strokeWidth={4} strokeDasharray="9 9" />
                            <circle cx={end.x} cy={end.y} r={12} fill="#0a0a0a" stroke="#4ade80" strokeWidth={6} />
                        </svg>
                        <div className="absolute bottom-2 left-2 w-32 rounded border border-border border-l-accent bg-background p-2 text-left text-[10px]">
                            <p className="mb-1 font-bold text-accent">Route Cost</p>
                            {["Distance", "Time", "Fuel", "Tolls", "Total"].map((item) => (
                                <p key={item} className="flex items-center justify-between py-0.5">
                                    {item} <span className="h-1.5 w-8 rounded-full bg-border" />
                                </p>
                            ))}
                        </div>
                        <span className="absolute right-2 top-2 rounded border border-border border-l-accent bg-background px-2 py-1.5 text-[10px] text-accent">
                            Compute New Route
                        </span>
                    </Screen>
                </div>
            </div>
            <figcaption className="mt-2 text-sm text-muted">
                "I designed the login, dashboard and trip screens, which lead users to the map where they can compare routes."
            </figcaption>
        </figure>
    );
}
