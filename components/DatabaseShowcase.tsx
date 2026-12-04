const databases = [
    { name: "Crime", source: "NZ Police", contents: "9,004 assault records across 398 areas", use: "Rating each area" },
    { name: "Suburbs", source: "Stats NZ", contents: "749 area boundaries", use: "Placing crime data on the map" },
    { name: "Traffic", source: "Auckland Transport", contents: "13,093 traffic counts", use: "Training the model" },
    { name: "Roads", source: "OpenStreetMap", contents: "96,533 road sections", use: "Finding routes" },
    { name: "pathshield.db", source: "SQLite", contents: "User and RouteData tables", use: "Saving accounts and searches" },
];

// Real rows from the finished crime database, one for each rating
const crimeRows = [
    { area: "Castor Bay", assaults: 1, severity: "Low" },
    { area: "Abbotts Park", assaults: 9, severity: "Medium" },
    { area: "Mt Eden South", assaults: 15, severity: "High" },
    { area: "Newmarket", assaults: 64, severity: "Very High" },
];

const tableStyle = "w-full border border-border bg-surface text-left";

export default function DatabaseShowcase() {
    return (
        <figure className="my-8 font-mono">
            <div className="rounded-lg border border-border bg-background p-4 text-xs text-foreground">
                <h3 className="mb-6 text-center text-sm text-accent">Databases Used</h3>

                <table className={tableStyle}>
                    <thead className="bg-accent/10 text-accent">
                        <tr>
                            <th className="px-2 py-2 md:px-3">Database</th>
                            <th className="px-2 py-2 md:px-3">Contents</th>
                            <th className="px-2 py-2 md:px-3">Used for</th>
                        </tr>
                    </thead>
                    <tbody>
                        {databases.map(({ name, source, contents, use }) => (
                            <tr key={name} className="border-t border-border align-top">
                                <td className="px-2 py-2 md:px-3">
                                    {name}
                                    <span className="block text-muted">{source}</span>
                                </td>
                                <td className="px-2 py-2 md:px-3">{contents}</td>
                                <td className="px-2 py-2 md:px-3 text-accent">{use}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <p className="mb-2 mt-6">
                    <span className="text-accent">&gt;</span> Inside the crime database
                </p>
                <table className={tableStyle}>
                    <thead className="bg-accent/10 text-accent">
                        <tr>
                            <th className="px-2 py-2 md:px-3">Area</th>
                            <th className="px-2 py-2 md:px-3">Assaults</th>
                            <th className="px-2 py-2 md:px-3">Severity</th>
                        </tr>
                    </thead>
                    <tbody>
                        {crimeRows.map(({ area, assaults, severity }) => (
                            <tr key={area} className="border-t border-border">
                                <td className="px-2 py-2 md:px-3">{area}</td>
                                <td className="px-2 py-2 md:px-3">{assaults}</td>
                                <td className="px-2 py-2 md:px-3 text-accent">{severity}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <figcaption className="mt-2 text-sm text-muted">
                "We combined thousands of police records into one total for each area, then rated the areas from low to very high."
            </figcaption>
        </figure>
    );
}
