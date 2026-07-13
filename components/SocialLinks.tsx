import { Container } from "./Container";
import { TrackedLink } from "./TrackedLink";

export const socialLinks = [
    {
        name: "Instagram",
        href: "https://www.instagram.com/renourishwithrachel?igsh=NzBiYW1lejVobmpk",
        icon: (
            <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
            >
                <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
            </svg>
        ),
    },
    {
        name: "Facebook",
        href: "https://www.facebook.com/profile.php?id=61579145203001#",
        icon: (
            <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
            >
                <path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V9H7v3h2v9h3v-9h2.5l.5-3H12V6.7c0-.4.3-.7.7-.7H15V3Z" />
            </svg>
        ),
    },
];

export function SocialLinks() {
    return (
        <section className="bg-cream px-4 sm:px-0">
            <Container className="rounded-[32px] border border-bone bg-cloud p-6 text-center shadow-[0_35px_60px_rgba(63,44,31,0.06)] sm:p-10">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sage">
                    Find us on socials
                </p>
                <h2 className="mt-3 text-3xl font-semibold text-bark">
                    Follow gentle guidance between sessions
                </h2>
                <p className="mx-auto mt-3 max-w-2xl text-bark/80">
                    Seasonal nourishment notes, herbal spotlights and behind-the-scenes snippets from
                    Longridge. Join the community:
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                    {socialLinks.map((link) => (
                        <TrackedLink
                            key={link.name}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            eventName={`${link.name.toLowerCase()}_click`}
                            eventParams={{ location: "social_section" }}
                            className="flex items-center gap-3 rounded-full border border-sand bg-white px-5 py-3 text-bark transition hover:border-sage"
                        >
                            <span className="text-sage">{link.icon}</span>
                            <span className="font-semibold">{link.name}</span>
                        </TrackedLink>
                    ))}
                </div>
            </Container>
        </section>
    );
}
