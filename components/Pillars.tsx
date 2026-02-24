import { Container } from "./Container";

const pillars = [
    {
        title: "Deep listening",
        description:
            "We begin with story, lifestyle, and lab context to identify patterns and stressors beneath symptoms.",
    },
    {
        title: "Whole-food therapeutics",
        description:
            "Seasonal meal maps, herbal allies, and supplementation only when it truly supports your plan.",
    },
    {
        title: "Sustainable rituals",
        description:
            "Gentle accountability, grounding practices, and check-ins to integrate changes with ease.",
    },
];

export function Pillars() {
    return (
        <section id="approach">
            <Container>
                <div className="space-y-4 text-center">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sage">
                        How we work
                    </p>
                    <h2 className="text-3xl font-semibold text-bark">The Renourish pillars</h2>
                    <p className="mx-auto max-w-2xl text-bark/80">
                        Rooted in naturopathic tradition and guided by evidence, each pillar
                        keeps your care tailored, warm, and grounded.
                    </p>
                </div>
                <div className="mt-10 grid gap-6 md:grid-cols-3">
                    {pillars.map((pillar) => (
                        <article
                            key={pillar.title}
                            className="rounded-3xl border border-bone bg-cloud p-6 text-left shadow-[0_25px_40px_rgba(63,44,31,0.04)]"
                        >
                            <h3 className="text-xl font-semibold text-bark">{pillar.title}</h3>
                            <p className="mt-3 text-bark/75">{pillar.description}</p>
                        </article>
                    ))}
                </div>
            </Container>
        </section>
    );
}
