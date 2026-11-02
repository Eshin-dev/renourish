import { Container } from "./Container";
import { TrackedLink } from "./TrackedLink";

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
                            Sessions are available virtually across the UK and in person in
                            Longridge, Preston. We respond to every enquiry within 1–2 working
                            days.
                        </p>
                    </div>
                    <div className="space-y-4 text-bark/80">
                        <div>
                            <p className="text-sm font-semibold text-bark/70">Email</p>
                            <TrackedLink
                                className="btn-link"
                                href="mailto:renourishwithrachel@hotmail.com"
                                eventName="book_consultation_click"
                                eventParams={{ location: "contact_section", action: "email_enquiry" }}
                            >
                                renourishwithrachel@hotmail.com
                            </TrackedLink>
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-bark/70">Consultation hours</p>
                            <p>Please get in touch to discuss mutually convenient times</p>
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-bark/70">Location</p>
                            <p>Longridge studio and online appointments.</p>
                        </div>
                        <div className="flex flex-wrap items-center gap-3">
                            <TrackedLink
                                className="btn-primary w-full justify-center sm:w-auto"
                                href="mailto:renourishwithrachel@hotmail.com"
                                eventName="book_consultation_click"
                                eventParams={{ location: "contact_section" }}
                            >
                                Book Consultation
                            </TrackedLink>
                            <TrackedLink
                                className="btn-link"
                                href="mailto:renourishwithrachel@hotmail.com?subject=Clarity%20Call"
                                eventName="request_clarity_call_click"
                                eventParams={{ location: "contact_section" }}
                            >
                                Request Clarity Call
                            </TrackedLink>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
