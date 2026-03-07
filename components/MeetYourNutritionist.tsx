import Image from "next/image";
import { Container } from "./Container";

export function MeetYourNutritionist() {
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
    const portraitSrc = `${basePath}/Rachel_new_room.jpeg`;

    return (
        <section className="bg-cloud/60 py-12 px-4 sm:px-0">
            <Container className="flex flex-col gap-10 rounded-[32px] border border-bone bg-white/80 p-6 shadow-[0_30px_60px_rgba(63,44,31,0.08)] lg:flex-row lg:items-center lg:gap-16">
                <div className="mx-auto w-full max-w-xl rounded-[32px] border border-sand bg-cloud/50 p-5 shadow-[0_35px_45px_rgba(63,44,31,0.12)]">
                    <Image
                        src={portraitSrc}
                        alt="Rachel, lead nutritionist"
                        width={760}
                        height={950}
                        className="h-auto w-full rounded-[28px]"
                        sizes="(max-width: 1024px) 80vw, 520px"
                        priority
                    />
                </div>
                <div className="space-y-5 text-bark">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sage">
                        Meet your nutritionist
                    </p>
                    <h2 className="text-3xl font-semibold">Rachel Dinsdale N.H.F Dip.</h2>
                    <p className="text-base font-medium text-bark/75">Dip. H.E in Adult Nursing (2009)</p>
                    <p className="text-lg text-bark/80">
                        With a 16-year career in nursing, comprising both hospital-based and general practice positions,
                        Rachel&apos;s experiences with her own health challenges led her down the path of natural healing.
                        After recognising that this was the true road to health, Rachel began studying with the
                        Nutritional Healing Foundation alongside working as a practice nurse and raising a young family,
                        in order to empower others. Today Rachel combines her nursing knowledge and her qualification in
                        naturopathic nutrition to guide her clients to renewed energy, vitality, and wellness, whilst
                        encouraging balance, deep healing, and calm within the body/mind.
                    </p>
                </div>
            </Container>
        </section>
    );
}
