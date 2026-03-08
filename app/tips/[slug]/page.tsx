import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactSection } from "@/components/ContactSection";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { TipLayout } from "@/components/tips/TipLayout";
import { getTipBySlug, tipSlugs } from "@/content/tips";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://eshin-dev.github.io";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const defaultSubpath = process.env.NODE_ENV === "production" ? "/renourish" : "";
const publicBasePath = basePath || defaultSubpath;

export const dynamic = "force-static";
export const dynamicParams = false;

type TipPageParams = {
    params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
    return tipSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: TipPageParams): Promise<Metadata> {
    const { slug } = await params;
    const tip = getTipBySlug(slug);

    if (!tip) {
        return {};
    }

    const canonicalPath = `/tips/${tip.slug}`;
    const canonicalHref = `${publicBasePath}${canonicalPath}`;
    const ogImage = `${siteUrl}${publicBasePath}/renourish_logo_tpBgrnd.png`;

    return {
        title: tip.title,
        description: tip.promise,
        alternates: {
            canonical: canonicalHref,
        },
        openGraph: {
            title: tip.title,
            description: tip.promise,
            url: `${siteUrl}${canonicalHref}`,
            type: "article",
            siteName: "Renourish",
            images: [
                {
                    url: ogImage,
                    width: 1200,
                    height: 630,
                    alt: tip.title,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: tip.title,
            description: tip.promise,
            images: [ogImage],
        },
    };
}

export default async function TipPage({ params }: TipPageParams) {
    const { slug } = await params;
    const tip = getTipBySlug(slug);

    if (!tip) {
        notFound();
    }

    const canonicalPath = `/tips/${tip.slug}`;
    const canonicalHref = `${publicBasePath}${canonicalPath}`;
    const shareUrl = `${siteUrl}${canonicalHref}`;

    return (
        <>
            <SiteHeader />
            <main>
                <TipLayout tip={tip} shareUrl={shareUrl} />
                <ContactSection />
            </main>
            <SiteFooter />
        </>
    );
}
