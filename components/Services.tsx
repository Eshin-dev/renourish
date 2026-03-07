import { Container } from "./Container";

const steps = [
    {
        title: "Case Taking Session",
        duration: "2 hours approx.",
        description:
            "In-depth discussion, including exploration of all head-to-toe messages the body/mind is communicating, with a personalised treatment plan devised.",
    },
    {
        title: "Renewal plan",
        duration: "Hourly follow ups every 2-3 weeks initially",
        description:
            "Treatment plans are revisited, altered, and adapted to your individual lifestyle and requirements.",
    },
    {
        title: "Check-ins",
        duration: "30 minutes",
        description:
            "Available for any potential refinements whilst promoting accountability, keeping healing practical and kind.",
    },
];

export function Services() {
    return (
        <section id="services" className="bg-sand/40">
            <Container>
                <div className="space-y-4 text-center">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sage">
                        Services
                    </p>
                    <h2 className="text-3xl font-semibold text-bark">
                        Consultations built for rhythm and renewal
                    </h2>
                    <p className="mx-auto max-w-3xl text-bark/80">
                        We work virtually or in-person by appointment. Expect thoughtful
                        guidance, realistic adjustments, and resources sent within 48 hours
                        of every session.
                    </p>
                </div>
                <div className="mt-10 grid gap-6 md:grid-cols-3">
                    {steps.map((step, index) => (
                        <article
                            key={step.title}
                            className="flex flex-col rounded-3xl border border-bone bg-cloud p-6"
                        >
                            <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-sage/15 text-sm font-semibold text-sage">
                                0{index + 1}
                            </span>
                            <h3 className="text-xl font-semibold text-bark">{step.title}</h3>
                            <p className="mt-2 text-sm font-medium text-sage">{step.duration}</p>
                            <p className="mt-3 text-bark/75">{step.description}</p>
                        </article>
                    ))}
                </div>
                <div className="mt-10 rounded-3xl border border-sage/30 bg-moss/10 p-6 text-center">
                    <p className="text-lg font-semibold text-bark">
                        Case taking consultations available for £95 whilst hourly follow up consultations are £65.
                    </p>
                    <p className="mt-2 text-bark/75">
                        Email <a className="btn-link" href="mailto:renourishwithrachel@hotmail.com">renourishwithrachel@hotmail.com</a> if you wish to discuss this further.
                    </p>
                </div>
            </Container>
        </section>
    );
}
