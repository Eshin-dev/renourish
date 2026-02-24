import { Container } from "./Container";

const testimonials = [
    {
        quote:
            "I finally understand how to fuel my energy without extremes. The plan felt caring, not prescriptive.",
        name: "Marina P.",
        detail: "Creative director & mum of two",
    },
    {
        quote:
            "Renourish translated my lab results into simple rituals and meals that work with my travel schedule.",
        name: "Darius K.",
        detail: "Wellness retreat host",
    },
    {
        quote:
            "Each session felt like a calm reset. Gentle tweaks stacked up to real improvements in sleep and digestion.",
        name: "Elliot R.",
        detail: "Photographer",
    },
];

export function Testimonials() {
    return (
        <section id="testimonials">
            <Container>
                <div className="space-y-4 text-center">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sage">
                        Client reflections
                    </p>
                    <h2 className="text-3xl font-semibold text-bark">Stories of renewal</h2>
                    <p className="mx-auto max-w-3xl text-bark/80">
                        Confidentiality matters, so we keep details minimal and impact tangible.
                    </p>
                </div>
                <div className="mt-10 grid gap-6 md:grid-cols-3">
                    {testimonials.map((item) => (
                        <figure
                            key={item.name}
                            className="rounded-3xl border border-sand bg-cloud p-6 text-left shadow-[0_30px_50px_rgba(63,44,31,0.05)]"
                        >
                            <blockquote className="text-bark/90">“{item.quote}”</blockquote>
                            <figcaption className="mt-4 text-sm font-semibold text-bark">
                                {item.name}
                                <p className="text-xs font-normal text-bark/60">{item.detail}</p>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </Container>
        </section>
    );
}
