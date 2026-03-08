import Link from "next/link";
import { Container } from "../Container";
import { TipContent } from "@/content/tips";
import { TipShareActions } from "./TipShareActions";

type TipLayoutProps = {
    tip: TipContent;
    shareUrl: string;
};

export function TipLayout({ tip, shareUrl }: TipLayoutProps) {
    return (
        <article className="bg-cream text-bark">
            <section className="bg-gradient-to-b from-cream to-cloud/60">
                <Container className="py-16">
                    <div className="flex flex-col gap-10 rounded-[32px] border border-sand/70 bg-white/70 p-8 shadow-[0_30px_70px_rgba(63,44,31,0.08)]">
                        <div className="flex flex-col gap-4">
                            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sage">{tip.heroEyebrow}</p>
                            <h1 className="text-4xl font-semibold text-bark sm:text-5xl">{tip.title}</h1>
                            <p className="text-lg text-bark/80">{tip.promise}</p>
                        </div>
                        <div className="flex flex-wrap gap-4 text-sm text-bark/70">
                            <div className="rounded-full border border-sand/80 px-4 py-2">Estimated read: {tip.readTime}</div>
                            <div className="rounded-full border border-sand/80 px-4 py-2">Designed for mornings or pre-session grounding</div>
                        </div>
                        <p className="text-base leading-relaxed text-bark/90">{tip.summary}</p>
                        <div className="flex flex-wrap gap-3">
                            <Link href={tip.ctaHref} className="btn-primary text-base">
                                {tip.ctaLabel}
                            </Link>
                            {tip.checklist && (
                                <Link href={tip.checklist.href} className="btn-link text-base">
                                    {tip.checklist.label}
                                </Link>
                            )}
                        </div>
                    </div>
                </Container>
            </section>

            <section>
                <Container className="grid gap-8 lg:grid-cols-3">
                    {tip.takeaways.map((takeaway) => (
                        <div
                            key={takeaway.title}
                            className="rounded-3xl border border-sand bg-white/70 p-6 shadow-[0_20px_50px_rgba(63,44,31,0.07)]"
                        >
                            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sage">Takeaway</p>
                            <h2 className="mt-3 text-2xl font-semibold text-bark">{takeaway.title}</h2>
                            <p className="mt-2 text-bark/80">{takeaway.detail}</p>
                        </div>
                    ))}
                </Container>
            </section>

            <section>
                <Container>
                    <div className="rounded-[32px] border border-sand bg-cloud/80 p-8 shadow-[0_30px_70px_rgba(63,44,31,0.08)]">
                        <div className="flex flex-col gap-4 text-center sm:text-left">
                            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sage">Actionable steps</p>
                            <h2 className="text-3xl font-semibold text-bark">Move through the ritual</h2>
                            <p className="text-bark/80">Follow each step with attention so your body registers predictability and ease.</p>
                        </div>
                        <ol className="mt-8 space-y-6">
                            {tip.steps.map((step, index) => (
                                <li
                                    key={step.title}
                                    className="rounded-3xl border border-sand/60 bg-white/80 p-6 shadow-[0_20px_45px_rgba(63,44,31,0.06)]"
                                >
                                    <div className="flex flex-col gap-2">
                                        <div className="flex items-baseline gap-3">
                                            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-sage">
                                                Step {String(index + 1).padStart(2, "0")}
                                            </span>
                                            <h3 className="text-xl font-semibold text-bark">{step.title}</h3>
                                        </div>
                                        <p className="text-bark/80">{step.description}</p>
                                        {step.prompt && <p className="text-sm text-bark/60">Gentle cue: {step.prompt}</p>}
                                    </div>
                                </li>
                            ))}
                        </ol>
                        <div className="mt-10">
                            <TipShareActions shareUrl={shareUrl} shareCopy={tip.shareCopy} hashtags={tip.hashtags} />
                        </div>
                    </div>
                </Container>
            </section>
        </article>
    );
}
