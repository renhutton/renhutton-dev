const gestures = [
    { hand: "Right", gesture: "Point with index finger", action: "Move cursor" },
    { hand: "Left", gesture: "Pinch index finger and thumb", action: "Click" },
    { hand: "Left", gesture: "Pinch twice", action: "Double click" },
    { hand: "Left", gesture: "Pinch and hold", action: "Drag" },
    { hand: "Left", gesture: "Pinch middle finger and thumb", action: "Right click" },
    { hand: "Left", gesture: "Pinch both fingers and thumb, then move hand closer or further away", action: "Scroll" },
];

export default function GestureTable() {
    return (
        <figure className="my-8 rounded-lg border border-border bg-background p-4 font-mono text-xs text-foreground">
            <figcaption className="mb-6 text-center text-sm text-accent">
                Gesture Controls
            </figcaption>

            <table className="w-full border border-border bg-surface text-left">
                <thead className="bg-accent/10 text-accent">
                    <tr>
                        <th className="px-3 py-2">Hand</th>
                        <th className="px-3 py-2">Gesture</th>
                        <th className="px-3 py-2">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {gestures.map(({ hand, gesture, action }) => (
                        <tr key={gesture} className="border-t border-border">
                            <td className="px-3 py-2">{hand}</td>
                            <td className="px-3 py-2">{gesture}</td>
                            <td className="px-3 py-2 text-accent">{action}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </figure>
    );
}
