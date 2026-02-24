import Image from "next/image";
import Link from "next/link";
import { Container } from "./Container";

const highlights = [
    "Personalized naturopathic nutrition plans",
    "Root-cause guidance grounded in herbal wisdom",
    "Support that fits real life rhythms",
];

export function Hero() {
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
    const logoFull = `${basePath}/renourish_logo_tpBgrnd.png`;

    return (
        <section id="hero" className="bg-cloud/70 pb-20 pt-24">
            <Container className="flex flex-col items-center gap-10 text-center">
                <div className="flex flex-col items-center gap-5">
                    <div className="relative flex h-60 w-60 items-center justify-center rounded-full bg-gradient-to-br from-cream to-sand/80 shadow-[0_40px_80px_rgba(63,44,31,0.12)] sm:h-72 sm:w-72">
                        <span className="absolute inset-2 rounded-full border border-sand/60" />
                        <Image
                            src={logoFull}
                            alt="Renourish logo"
                            width={260}
                            height={290}
                            priority
                            className="relative z-10 h-36 w-auto sm:h-44"
                        />
                    </div>
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sage">
                        Nourish your whole self
                    </p>
                    <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-bark sm:text-5xl">
                        Naturopathic nutrition consultations for grounded energy and steady vitality.
                    </h1>
                    <p className="max-w-2xl text-lg text-bark/80">
                        Renourish partners with you to understand your body&apos;s signals, rebuild nourishment, and create
                        rituals that feel gentle yet deeply restorative.
                    </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-4">
                    <a className="btn-primary" href="mailto:hello@renourish.co">
                        Book a Consultation
                    </a>
                    <Link href="#services" className="btn-link">
                        Explore the Process
                    </Link>
                </div>
                <ul className="grid w-full gap-4 text-left text-bark/85 md:grid-cols-3">
                    {highlights.map((line) => (
                        <li key={line} className="flex items-center gap-3 rounded-2xl border border-sand bg-cream/80 px-4 py-3">
                            <span className="inline-flex h-2.5 w-2.5 rounded-full bg-sage" />
                            {line}
                        </li>
                    ))}
                </ul>
                <div className="w-full rounded-[32px] border border-sand bg-gradient-to-br from-cloud to-sand/60 p-8 text-left shadow-[0_35px_60px_rgba(63,44,31,0.08)] md:grid md:grid-cols-2 md:items-center md:gap-8">
                    <div>
                        <p className="text-sm font-medium uppercase tracking-wide text-sage">Gentle structure</p>
                        <p className="mt-4 text-3xl font-semibold text-bark">3-part journey</p>
                        <p className="mt-2 text-sm text-bark/70">Assess | Renew | Sustain</p>
                        <p className="mt-6 text-bark/80">
                            Each session marries modern nutrition science with botanicals, mindful practices, and seasonal
                            adjustments so you can feel centered year-round.
                        </p>
                    </div>
                    <div className="mt-6 rounded-3xl border border-bone bg-cream p-6 md:mt-0">
                        <p className="text-sm font-semibold text-sage">What to expect</p>
                        <ul className="mt-4 space-y-3 text-sm text-bark/80">
                            <li>Comprehensive intake & functional review</li>
                            <li>Tailored nourishment plan within 48 hours</li>
                            <li>Ongoing, compassionate check-ins</li>
                        </ul>
                    </div>
                </div>
            </Container>
        </section>
    );
}
