import Image from "next/image";
import Link from "next/link";
import { Container } from "./Container";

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
            <Container className="flex flex-wrap items-center gap-4 py-4">
                <Link href="#hero" className="flex items-center gap-3 text-bark">
                    <Image
                        src={logoSrc}
                        alt="Renourish logo"
                        width={84}
                        height={94}
                        priority
                        className="h-12 w-auto"
                    />
                    <span className="text-lg font-semibold tracking-wide">Renourish</span>
                </Link>
                <nav className="ml-auto w-full sm:w-auto">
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
                <a className="btn-primary text-sm w-full justify-center sm:ml-4 sm:w-auto" href="mailto:hello@renourish.co">
                    Book consultation
                </a>
            </Container>
        </header>
    );
}
