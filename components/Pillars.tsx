import { Container } from "./Container";

const pillars = [
    {
        title: "Thorough case taking",
        description:
            "We begin with your story including current signs, symptoms, and issues and follow by exploring potential contributing factors including past medical history and life experiences.",
    },
    {
        title: "Whole-food therapeutics",
        description:
            "Considering seasonal change and incorporating wisdom from Traditional Chinese Medicine, treatment plans are devised which explain the subtle and gentle yet powerful shifts.",
    },
    {
        title: "Sustainable rituals",
        description:
            "Regular sessions to integrate changes with confidence and ease, with reassuring accountability to promote long lasting and successful shifts.",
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
                        Whilst the knowledge is rooted in naturopathic teachings and guided by scientific evidence, each
                        pillar keeps your individual case personal to you and is structured with your views at the very heart
                        of your journey.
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
