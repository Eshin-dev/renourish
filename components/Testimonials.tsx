import { Container } from "./Container";

const testimonials = [
    {
        quote:
            "Over time, Rachel has helped me better understand my body's individual needs. I've genuinely appreciated her support and guidance over the past few months.",
        name: "Sally",
        detail: "Private client",
    },
    {
        quote:
            "This has genuinely made such a difference. The more I continue with the advice and guidance she gives, the less frequent my endometriosis symptoms are becoming. Highly recommended!",
        name: "Sarah",
        detail: "Private client",
    },
    {
        quote:
            "Rachel has been so caring and understanding in her approach. I am a lot less stressed, no longer bloated, and sleeping eight hours a night. My energy has increased and I feel so good now I know what to eat and that I am getting a good, nutritious diet.",
        name: "Annie",
        detail: "Private client",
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
                    <h2 className="text-3xl font-semibold text-bark">Stories of Renewal</h2>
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
