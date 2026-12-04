const gestures = ["both hands flat", "left hand fist", "left hand peace", "right hand peace"];

// Each row is the real gesture, each column is what the model predicted
const results = [
    [38, 0, 0, 2],
    [0, 40, 0, 0],
    [0, 0, 40, 0],
    [0, 0, 0, 40],
];

// Higher numbers get a stronger green
function shade(value: number) {
    if (value === 0) return undefined;
    return `rgba(74, 222, 128, ${Math.max(0.12, value / 80)})`;
}

export default function ConfusionMatrix() {
    return (
        <figure className="my-8 font-mono">
            <div className="rounded-lg border border-border bg-background p-4 text-xs text-foreground">
                <p className="mb-6 text-center text-sm text-accent">Gesture Model Confusion Matrix</p>

                <table className="w-full table-fixed border-collapse bg-surface text-center">
                    <thead className="bg-accent/10 text-accent">
                        <tr>
                            <th rowSpan={2} className="border border-border p-2">Actual</th>
                            <th colSpan={4} className="border border-border p-2">Predicted</th>
                        </tr>
                        <tr>
                            {gestures.map((gesture) => (
                                <th key={gesture} scope="col" className="border border-border p-2 font-normal">
                                    {gesture}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {results.map((row, i) => (
                            <tr key={gestures[i]}>
                                <th scope="row" className="border border-border bg-accent/10 p-2 font-normal text-accent">
                                    {gestures[i]}
                                </th>
                                {row.map((value, j) => (
                                    <td
                                        key={gestures[j]}
                                        className={`h-16 border border-border text-sm ${value === 0 ? "text-muted" : "font-bold"}`}
                                        style={{ backgroundColor: shade(value) }}
                                    >
                                        {value}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <figcaption className="mt-2 text-sm text-muted">
                "I trained a model to recognise four hand gestures, and it got 158 out of 160 test samples right."
            </figcaption>
        </figure>
    );
}
