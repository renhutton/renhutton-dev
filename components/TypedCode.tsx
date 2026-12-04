"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import type { ThemedToken } from "shiki";

const SPEED = 25; // milliseconds per character
const GREEN = "#4ade80";

interface Props {
    file: string;
    lines: ThemedToken[][]; // the code, split into coloured pieces
}

export default function TypedCode({ file, lines }: Props) {
    const boxRef = useRef<HTMLDivElement>(null);
    const [count, setCount] = useState(0); // how many characters are showing

    // Everything the terminal types, as a list of coloured characters
    const chars = [
        { content: "$ ", color: GREEN },
        { content: `cat ${file}\n`, color: "#f8f8f2" },
        ...lines.flatMap((line) => [...line, { content: "\n", color: undefined }]),
        { content: "$ ", color: GREEN },
    ].flatMap(({ content, color }) => [...content].map((char) => ({ char, color })));
    const total = chars.length;

    useEffect(() => {
        const box = boxRef.current;
        if (!box) return;

        // Skip the animation for people who have turned motion off
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setCount(total);
            return;
        }

        let timer: ReturnType<typeof setInterval>;

        // Start typing once the terminal is scrolled into view
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                observer.disconnect();

                let typed = 0;
                timer = setInterval(() => {
                    typed += 1;
                    setCount(typed);
                    if (typed >= total) clearInterval(timer);
                }, SPEED);
            },
            { threshold: 0.5 }
        );
        observer.observe(box);

        return () => {
            observer.disconnect();
            clearInterval(timer);
        };
    }, [total]);

    const cursor = (
        <span className="absolute text-accent animate-cursor-blink">▊</span>
    );

    return (
        <div ref={boxRef} className="rounded-lg overflow-hidden border border-border bg-background font-mono">
            {/* Title bar */}
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
                <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
                <span className="ml-2 text-xs text-muted">{file}</span>
            </div>

            <pre className="relative overflow-x-auto p-4 text-sm [font-variant-ligatures:none]">
                <code>
                    {chars.map(({ char, color }, i) => (
                        <Fragment key={i}>
                            {i === count && cursor}
                            <span className={i < count ? "" : "opacity-0"} style={{ color }}>
                                {char}
                            </span>
                        </Fragment>
                    ))}
                    {count === total && cursor}
                </code>
            </pre>
        </div>
    );
}