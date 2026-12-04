export interface Project {
    slug: string; //page address /projects/<slug>
    title: string;
    summary: string; // short text on home page card
    rundown: string[]; // text on the project page
    learnt?: string[]; // "What I learnt" text at the end of the project page
    tech: string[];
    githubUrl?: string;
    images?: { src: string; caption: string }[];
    snippet?: {
        file: string;
        lang: "python" | "csharp" | "sql";
        caption: string;
        code: string;
    };

}

export const projects: Project[] = [
    {
        slug: "hands-on",
        title: "'Hands On' - Gesture-Based Surgical Interface",
        summary:
            "A gesture-based system that lets surgeons access medical information in the operating theatre without physical contact.",
        rundown: [
            "A collaborative internship project completed with WellOral. This software was designed to maintain sterility in clinical environments by removing the need for physical input devices.",
            "The system interprets hand movements using machine learning algorithms and translates them into real-time computer commands. It's built with Google's MediaPipe, integrated with Python and OpenCV.",
        ],
        learnt: [
            "The biggest thing I learnt is that the most accurate option isn't always the best one to use. My gesture model got 158 out of 160 test samples right, but it made the cursor feel sluggish. Measuring the distance between fingertips was simpler and faster, so we used that instead.",
            "I also learnt how much the room matters. The system ran at anywhere from 16 to 24 frames per second depending on the lighting, so it could feel slower in one room than another.",
        ],
        tech: ["Python", "MediaPipe", "OpenCV", "Machine Learning", "Computer Vision", "Raspberry Pi"],
        githubUrl: "https://github.com/renhutton/CS301.3",

        snippet: {
            file: "cursor_move.py",
            lang: "python",
            caption: "Small hand tremors made the cursor shake, making it difficult for the user to point accurately. I fixed this issue by moving the cursor only part of the way to the fingertip on each frame, smoothing out the jitter.",
            code: `tip = hand.landmark[8]
target_x = int(tip.x * FRAME_WIDTH)
target_y = int(tip.y * FRAME_HEIGHT)

alpha = 1 - SMOOTHING
cursor_x = int(cursor_x + alpha * (target_x - cursor_x))
cursor_y = int(cursor_y + alpha * (target_y - cursor_y))`,
        },
    },


    {
        slug: "pathshield",
        title: "'PathShield' - Safer Urban Navigation",
        summary:
            "A navigation system that helps users plot safer, more informed routes through Auckland city.",
        rundown: [
            "A collaboratively built navigation system that combines traffic data and crime statistics with geospatial mapping.",
            "PathShield was designed to steer drivers away from high-crime areas and heavy traffic. The prototype compares two driving routes on a map and estimates the travel time and cost. It's built in Python with OSMnx, GeoPandas, and NetworkX.",
        ],
        learnt: [
            "The biggest thing I learnt is how messy real-world data can be. Some of the data we wanted, like street lighting, wasn't available, and the police and map data used different names for the same places. Cleaning and matching it all had to come before we could build anything on top of it.",
            "I also learnt how much speed matters to the people using an app. Our first version rebuilt the road map for every search, which made it slow. Saving a copy to reuse cut the waiting time.",
        ],
        tech: ["Python", "OSMnx", "GeoPandas", "NetworkX", "Data Analysis", "Geospatial Mapping"],
        githubUrl: "https://github.com/Yoshiaroo1/205.2-assessment",

        snippet: {
            file: "linked_position.py",
            lang: "python",
            caption: "The police data says 'Mt Eden' but the map data says 'Mount Eden'. I solved this by tidying up the names, then using fuzzy matching to find the closest match for the ones that were still different.",
            code: `s = unidecode(s)             # remove accents
s = expand_abbreviations(s)  # expand abbreviations

match, score, _ = process.extractOne(
    str(name), choices, scorer=fuzz.token_sort_ratio
)
mapping[name] = match if score >= score_cutoff else None`,
        },
    },
    {
        slug: "forensicnerf",
        title: "'ForensicNeRF' - 3D Crime Scene Reconstruction",
        summary:
            "A prototype that turns an Android phone recording into a 3D crime scene that investigators can explore, measure and annotate.",
        rundown: [
            "A collaboratively built student prototype, designed as a low-cost alternative to laser scanners for documenting crime scenes.",
            "An Android app records video along with the phone's position. A desktop app then uses Nerfstudio to turn the recording into a 3D Gaussian splat on a local GPU, so sensitive footage never has to go to the cloud.",
            "In the Unity viewer, investigators can move around the scene, mark evidence, measure distances and export a report. File checksums and an audit log help show whether a capture has been changed.",
        ],
        tech: ["Python", "Kotlin", "Unity", "C#", "Nerfstudio", "Gaussian Splatting", "ARCore", "COLMAP", "SQLite"],
        githubUrl: "https://github.com/Yoshiaroo1/CS302.3-MVP-Development",

        snippet: {
            file: "schema.sql",
            lang: "sql",
            caption: "Evidence is only useful if you can show it hasn't been changed. I designed the case database to store a checksum, a kind of digital fingerprint, for every capture so it can be checked again later.",
            code: `CREATE TABLE IF NOT EXISTS case_record (
    case_id           TEXT PRIMARY KEY,
    investigator_id   TEXT NOT NULL,
    timestamp         TEXT NOT NULL,
    checksum          TEXT NOT NULL,
    checksum_verified INTEGER NOT NULL DEFAULT 0
);`,
        },
    },
];






