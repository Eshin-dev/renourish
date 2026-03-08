"use client";

import { useState } from "react";

type TipShareActionsProps = {
    shareUrl: string;
    shareCopy: string;
    hashtags: string[];
};

const socials = [
    {
        name: "Instagram",
        buildHref: (url: string) =>
            `https://www.instagram.com/?url=${encodeURIComponent(url)}`,
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
                <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
            </svg>
        ),
    },
    {
        name: "Facebook",
        buildHref: (url: string, copy?: string) => {
            const base = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
            return copy ? `${base}&quote=${encodeURIComponent(copy)}` : base;
        },
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
                <path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V9H7v3h2v9h3v-9h2.5l.5-3H12V6.7c0-.4.3-.7.7-.7H15V3Z" />
            </svg>
        ),
    },
    {
        name: "Pinterest",
        buildHref: (url: string, copy: string) =>
            `https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&description=${encodeURIComponent(
                copy,
            )}`,
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
                <path d="M12 2.5c-5.1 0-9.1 3.7-9.1 8.6 0 3.5 2.2 6.4 5.4 7.6-.1-.6-.2-1.5 0-2.1.2-.8 1.4-5 1.4-5s-.4-.9-.4-2.2c0-2.1 1.2-3.7 2.7-3.7 1.3 0 1.9 1 1.9 2.1 0 1.3-.8 3.1-1.3 4.9-.4 1.5.8 2.7 2.2 2.7 2.6 0 4.6-2.7 4.6-6.6C21.3 6 17.4 2.5 12 2.5Z" />
                <path d="m9.5 21.3 1-3.6" />
            </svg>
        ),
    },
];

export function TipShareActions({ shareUrl, shareCopy, hashtags }: TipShareActionsProps) {
    const [copied, setCopied] = useState(false);

    async function handleCopy() {
        try {
            await navigator.clipboard.writeText(shareUrl);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (error) {
            console.warn("Clipboard copy failed", error);
        }
    }

    return (
        <div className="rounded-3xl border border-sand/70 bg-cloud/70 p-6 shadow-[0_25px_60px_rgba(63,44,31,0.08)]">
            <div className="flex flex-col gap-3">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sage">Share this tip</p>
                <p className="text-lg text-bark/80">{shareCopy}</p>
                <p className="text-sm text-bark/60">{hashtags.join(" ")}</p>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                    type="button"
                    onClick={handleCopy}
                    className="rounded-full border border-sage/40 bg-sage/10 px-4 py-2 text-sm font-semibold text-bark transition hover:bg-sage/20"
                    aria-live="polite"
                >
                    {copied ? "Link copied" : "Copy link"}
                </button>
                {socials.map((social) => (
                    <a
                        key={social.name}
                        href={social.buildHref(shareUrl, `${shareCopy} ${hashtags.join(" ")}`)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-sand bg-white/70 px-4 py-2 text-sm font-semibold text-bark transition hover:border-sage"
                    >
                        <span className="text-sage">{social.icon}</span>
                        {social.name}
                    </a>
                ))}
            </div>
        </div>
    );
}
