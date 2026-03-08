"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { tips } from "@/content/tips";
import { Container } from "./Container";
import { socialLinks } from "./SocialLinks";

const navLinks = [
    { href: "#approach", label: "Approach" },
    { href: "#services", label: "Services" },
    { href: "#testimonials", label: "Stories" },
    { href: "#contact", label: "Contact" },
];

const tipNavItems = tips.map((tip) => ({
    slug: tip.slug,
    title: tip.title,
    promise: tip.promise,
    readTime: tip.readTime,
}));

export function SiteHeader() {
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
    const logoSrc = `${basePath}/renourish_logo_tpBgrnd.png`;
    const [tipsOpen, setTipsOpen] = useState(false);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const tipsNavRef = useRef<HTMLLIElement>(null);
    const hoverTimeoutRef = useRef<number | null>(null);
    const closeTimeoutRef = useRef<number | null>(null);

    const openTips = () => {
        if (hoverTimeoutRef.current) {
            window.clearTimeout(hoverTimeoutRef.current);
            hoverTimeoutRef.current = null;
        }
        setTipsOpen(true);
    };

    const closeTipsWithDelay = () => {
        if (hoverTimeoutRef.current) {
            window.clearTimeout(hoverTimeoutRef.current);
        }
        hoverTimeoutRef.current = window.setTimeout(() => {
            setTipsOpen(false);
            hoverTimeoutRef.current = null;
        }, 150);
    };

    const closeTipsAfterNavigation = () => {
        if (closeTimeoutRef.current) {
            window.clearTimeout(closeTimeoutRef.current);
        }
        closeTimeoutRef.current = window.setTimeout(() => {
            setTipsOpen(false);
            closeTimeoutRef.current = null;
        }, 30);
    };

    useEffect(() => {
        function handleClick(event: MouseEvent) {
            if (tipsNavRef.current && !tipsNavRef.current.contains(event.target as Node)) {
                setTipsOpen(false);
            }
        }

        function handleKey(event: KeyboardEvent) {
            if (event.key === "Escape") {
                setTipsOpen(false);
                buttonRef.current?.focus();
            }
        }

        document.addEventListener("mousedown", handleClick);
        document.addEventListener("keydown", handleKey);

        return () => {
            document.removeEventListener("mousedown", handleClick);
            document.removeEventListener("keydown", handleKey);
            if (hoverTimeoutRef.current) {
                window.clearTimeout(hoverTimeoutRef.current);
            }
            if (closeTimeoutRef.current) {
                window.clearTimeout(closeTimeoutRef.current);
            }
        };
    }, []);

    return (
        <header className="sticky top-0 z-30 border-b border-sand/60 bg-cream/95 backdrop-blur">
            <Container className="flex flex-col items-center gap-4 py-4 text-center">
                <div className="flex w-full flex-wrap items-center justify-center gap-4">
                    <Link href="#hero" className="flex items-center gap-3 text-bark">
                        <Image
                            src={logoSrc}
                            alt="Renourish logo"
                            width={84}
                            height={94}
                            priority
                            className="h-12 w-auto"
                        />
                        {/* <span className="text-lg font-semibold tracking-wide">Renourish</span> */}
                    </Link>
                    <nav aria-label="Primary">
                        <ul className="flex flex-wrap items-center justify-center gap-4 text-sm font-medium text-bark/80">
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="rounded-full px-3 py-1 transition hover:bg-sand/80 hover:text-bark"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                            <li
                                className="relative"
                                onMouseEnter={openTips}
                                onMouseLeave={closeTipsWithDelay}
                                ref={tipsNavRef}
                            >
                                <button
                                    ref={buttonRef}
                                    type="button"
                                    className="rounded-full px-3 py-1 transition hover:bg-sand/80 hover:text-bark"
                                    aria-expanded={tipsOpen}
                                    aria-controls="tips-menu-mobile tips-menu-desktop"
                                    onFocus={openTips}
                                    onClick={() => setTipsOpen((prev) => !prev)}
                                >
                                    Tips
                                </button>
                                <div className="sm:hidden">
                                    {tipsOpen && (
                                        <div
                                            className="mt-3 flex flex-col gap-3 rounded-3xl border border-sand bg-white/90 p-4 text-left shadow-[0_25px_60px_rgba(63,44,31,0.08)]"
                                            id="tips-menu-mobile"
                                        >
                                            {tipNavItems.map((tip) => (
                                                <Link
                                                    key={tip.slug}
                                                    href={`/tips/${tip.slug}`}
                                                    className="rounded-2xl border border-sand/80 bg-cream/80 p-4 text-left transition hover:border-sage"
                                                    onClick={closeTipsAfterNavigation}
                                                >
                                                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sage">
                                                        {tip.readTime} read
                                                    </p>
                                                    <p className="mt-2 text-base font-semibold text-bark">{tip.title}</p>
                                                    <p className="mt-1 text-sm text-bark/70">{tip.promise}</p>
                                                </Link>
                                            ))}
                                            <Link
                                                href="/#contact"
                                                className="btn-primary text-sm"
                                                onClick={closeTipsAfterNavigation}
                                            >
                                                Book a consultation
                                            </Link>
                                        </div>
                                    )}
                                </div>
                                <div
                                    id="tips-menu-desktop"
                                    className={`absolute left-1/2 top-full mt-3 hidden w-96 -translate-x-1/2 flex-col gap-3 rounded-3xl border border-sand bg-white/95 p-5 text-left shadow-[0_35px_65px_rgba(63,44,31,0.12)] transition duration-200 sm:flex ${tipsOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
                                        }`}
                                >
                                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sage">Latest tips</p>
                                    {tipNavItems.map((tip) => (
                                        <Link
                                            key={tip.slug}
                                            href={`/tips/${tip.slug}`}
                                            className="rounded-2xl border border-sand/80 bg-cream/90 p-4 transition hover:border-sage"
                                            onClick={closeTipsAfterNavigation}
                                        >
                                            <div className="flex items-baseline justify-between gap-3">
                                                <p className="text-sm font-semibold text-bark">{tip.title}</p>
                                                <span className="text-xs uppercase tracking-[0.2em] text-bark/50">
                                                    {tip.readTime}
                                                </span>
                                            </div>
                                            <p className="mt-2 text-sm text-bark/70">{tip.promise}</p>
                                        </Link>
                                    ))}
                                    <Link
                                        href="/#contact"
                                        className="btn-primary text-sm"
                                        onClick={closeTipsAfterNavigation}
                                    >
                                        Book a consultation
                                    </Link>
                                </div>
                            </li>
                        </ul>
                    </nav>
                </div>
                <div className="flex w-full flex-wrap items-center justify-center gap-3">
                    {socialLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={link.name}
                            className="rounded-full border border-sand/80 p-2 text-bark/70 transition hover:border-sage hover:text-sage"
                        >
                            <span className="flex h-5 w-5 items-center justify-center text-inherit">{link.icon}</span>
                        </a>
                    ))}
                </div>
            </Container>
        </header>
    );
}
