import Image from "next/image";
import { Container } from "./Container";

export function MeetYourNutritionist() {
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
    const portraitSrc = `${basePath}/Rachel.jpg`;

    return (
        <section className="bg-cloud/60 py-12">
            <Container className="flex flex-col gap-10 rounded-[32px] border border-bone bg-white/80 p-6 shadow-[0_30px_60px_rgba(63,44,31,0.08)] lg:flex-row lg:items-center lg:gap-16">
                <div className="mx-auto w-full max-w-xs rounded-[28px] border border-sand bg-cloud/50 p-3 shadow-[0_35px_45px_rgba(63,44,31,0.12)]">
                    <Image
                        src={portraitSrc}
                        alt="Rachel, lead nutritionist"
                        width={520}
                        height={640}
                        className="h-auto w-full rounded-[20px]"
                        sizes="(max-width: 1024px) 70vw, 320px"
                        priority
                    />
                </div>
                <div className="space-y-5 text-bark">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sage">
                        Meet your nutritionist
                    </p>
                    <h2 className="text-3xl font-semibold">Rachel Dinsdale, BHSc, mNutr</h2>
                    <p className="text-lg text-bark/80">
                        Rachel is a UK-based naturopathic nutritionist rooted in Longridge, Preston. With a
                        background in functional medicine and herbal therapeutics, she helps clients translate
                        clinical insight into everyday nourishment rituals that feel achievable and kind. She
                        loves weaving seasonal produce, mindful eating, and nervous-system support into every
                        plan.
                    </p>
                    <p className="text-bark/70">
                        Placeholder copy: add Rachel&apos;s qualifications, approach, and a personal note about her
                        philosophy here.
                    </p>
                </div>
            </Container>
        </section>
    );
}
