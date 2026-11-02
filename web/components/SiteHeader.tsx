import Image from "next/image";
import Link from "next/link";
import { Container } from "./Container";
import { socialLinks } from "./SocialLinks";
import { TrackedLink } from "./TrackedLink";

const navLinks = [
    { href: "#approach", label: "Approach" },
    { href: "#services", label: "Services" },
    { href: "#testimonials", label: "Stories" },
    { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
    const logoSrc = `${basePath}/renourish_logo_tpBgrnd.png`;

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
                        </ul>
                    </nav>
                </div>
                <div className="flex w-full flex-wrap items-center justify-center gap-3">
                    {socialLinks.map((link) => (
                        <TrackedLink
                            key={link.name}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={link.name}
                            eventName={`${link.name.toLowerCase()}_click`}
                            eventParams={{ location: "header" }}
                            className="rounded-full border border-sand/80 p-2 text-bark/70 transition hover:border-sage hover:text-sage"
                        >
                            <span className="flex h-5 w-5 items-center justify-center text-inherit">{link.icon}</span>
                        </TrackedLink>
                    ))}
                </div>
            </Container>
        </header>
    );
}
