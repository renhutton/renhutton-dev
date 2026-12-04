import { Fragment } from "react";
import { Arrow } from "@/components/ClassDiagram";

// PK = the table's own ID, FK = the ID that links it to the table before
// In order: each arrow leads to the next table in the list
const tables = [
    {
        name: "case_record",
        fields: [
            ["case_id", "PK"],
            ["investigator_id"],
            ["timestamp"],
            ["checksum"],
            ["checksum_verified"],
        ],
        place: "md:col-start-1 md:row-start-1",
        arrow: { direction: "right", label: "case_id", place: "md:col-start-2 md:row-start-1" },
    },
    {
        name: "export_package",
        fields: [
            ["package_id", "PK"],
            ["case_id", "FK"],
            ["video_path"],
            ["imu_log_path"],
            ["checksum"],
        ],
        place: "md:col-start-3 md:row-start-1",
        arrow: { direction: "down", label: "package_id", place: "md:col-start-3 md:row-start-2" },
    },
    {
        name: "processing_job",
        fields: [
            ["job_id", "PK"],
            ["package_id", "FK"],
            ["status"],
            ["start_time"],
            ["end_time"],
        ],
        place: "md:col-start-3 md:row-start-3",
        arrow: { direction: "left", label: "job_id", place: "md:col-start-2 md:row-start-3" },
    },
    {
        name: "reconstruction_output",
        fields: [
            ["output_id", "PK"],
            ["job_id", "FK"],
            ["splat_path"],
            ["mesh_path"],
        ],
        place: "md:col-start-1 md:row-start-3",
    },
] as const;

export default function CaseDatabase() {
    return (
        <figure className="my-8 font-mono">
            <div className="rounded-lg border border-border bg-background p-4 text-xs text-foreground">
                <h2 className="mb-6 text-center text-sm text-accent">Case Database Diagram</h2>

                <div className="grid md:grid-cols-[1fr_6rem_1fr]">
                    {tables.map((table) => (
                        <Fragment key={table.name}>
                            <div className={`border border-border bg-surface ${table.place}`}>
                                <h3 className="border-b border-border bg-accent/10 px-2 py-2 text-center font-bold text-accent">
                                    {table.name}
                                </h3>
                                <ul className="space-y-1 px-3 py-2">
                                    {table.fields.map(([field, key]) => (
                                        <li key={field} className="flex justify-between">
                                            {field}
                                            {key && <span className="text-accent">{key}</span>}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            {"arrow" in table && <Arrow {...table.arrow} />}
                        </Fragment>
                    ))}
                </div>
            </div>
            <figcaption className="mt-2 text-sm text-muted">
                "A 3D scene isn't much use as evidence if you can't show where it came from. I
                linked the tables so each scene can be traced back to its original video and case."
            </figcaption>
        </figure>
    );
}
