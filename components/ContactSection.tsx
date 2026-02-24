import { Container } from "./Container";

export function ContactSection() {
    return (
        <section id="contact" className="bg-sand/40 py-10 sm:py-16">
            <Container>
                <div className="grid gap-8 rounded-[32px] border border-bone bg-cloud p-6 shadow-[0_45px_70px_rgba(63,44,31,0.07)] sm:p-8 lg:grid-cols-2">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sage">
                            Ready when you are
                        </p>
                        <h2 className="mt-4 text-3xl font-semibold text-bark">
                            Book a consultation or request a clarity call
                        </h2>
                        <p className="mt-4 text-bark/80">
                            Sessions are available virtually worldwide and in-person in the
                            Pacific Northwest. We respond to every inquiry within 1-2 business
                            days.
                        </p>
                    </div>
                    <div className="space-y-4 text-bark/80">
                        <div>
                            <p className="text-sm font-semibold text-bark/70">Email</p>
                            <a className="btn-link" href="mailto:hello@renourish.co">
                                hello@renourish.co
                            </a>
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-bark/70">Consultation hours</p>
                            <p>Tuesday – Friday, 9am – 5pm PT</p>
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-bark/70">Location</p>
                            <p>Seattle studio & secure telehealth.</p>
                        </div>
                        <div className="flex flex-wrap items-center gap-3">
                            <a className="btn-primary" href="mailto:hello@renourish.co">
                                Book consultation
                            </a>
                            <a className="btn-link" href="mailto:hello@renourish.co?subject=Clarity%20Call">
                                Request clarity call
                            </a>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
