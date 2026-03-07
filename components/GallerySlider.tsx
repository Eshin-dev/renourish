'use client';

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

const slides = [
    { file: "/gallery/gallery_1.jpg", alt: "Fresh herbs beside a mortar and pestle" },
    { file: "/gallery/gallery_2.jpg", alt: "Colorful seasonal vegetables on a board" },
    { file: "/gallery/gallery_3.jpg", alt: "Warm herbal tea with citrus slices" },
    { file: "/gallery/gallery_4.jpg", alt: "Whole foods and grains displayed on linen" },
    { file: "/gallery/gallery_5.jpg", alt: "Nutrition consultation workspace with notes" },
    { file: "/gallery/mackrel_pate.png", alt: "Mackerel pate served with seeded crackers" },
    { file: "/gallery/soup.jpeg", alt: "Seasonal vegetable soup in a ceramic bowl" },
];

const SLIDE_DURATION = 7000;

export function GallerySlider() {
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
    const imageSources = useMemo(() => slides.map((slide) => ({
        ...slide,
        src: `${basePath}${slide.file}`,
    })), [basePath]);

    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const timer = window.setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % imageSources.length);
        }, SLIDE_DURATION);
        return () => window.clearInterval(timer);
    }, [imageSources.length]);

    const goTo = (direction: 'next' | 'prev') => {
        setActiveIndex((prev) => {
            if (direction === 'next') {
                return (prev + 1) % imageSources.length;
            }
            return (prev - 1 + imageSources.length) % imageSources.length;
        });
    };

    return (
        <section className="bg-cream py-14" aria-label="Renourish gallery">
            <div className="mx-auto mb-10 w-full max-w-6xl px-6 text-center sm:px-8">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sage">Kitchen inspiration</p>
                <h2 className="mt-3 text-3xl font-semibold text-bark">Individually tailored nourishment in mind.</h2>
                <p className="mt-4 text-bark/80">
                    With the enjoyment of food being paramount, as well as focusing on correct fuel sources, nutrient dense
                    treats and comforting alternatives, Rachel&apos;s philosophy is to focus on balancing these contributing
                    factors, aiming for positive health outcomes whilst deeply nourishing the body/mind.
                </p>
            </div>
            <div className="mx-auto w-full max-w-6xl px-4 sm:px-0">
                <div className="relative h-[460px] w-full overflow-hidden rounded-[40px] shadow-[0_50px_90px_rgba(63,44,31,0.12)]">
                    {imageSources.map((slide, index) => (
                        <div
                            key={slide.src}
                            className={`absolute inset-0 transition-opacity duration-700 ease-out ${index === activeIndex ? 'opacity-100' : 'opacity-0'
                                }`}
                            aria-hidden={index !== activeIndex}
                        >
                            <Image
                                src={slide.src}
                                alt={slide.alt}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1200px"
                                priority={index === 0}
                            />
                        </div>
                    ))}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent" aria-hidden="true" />
                    <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
                        {imageSources.map((_, index) => (
                            <span
                                key={index}
                                className={`h-1.5 w-10 rounded-full transition ${index === activeIndex ? 'bg-white' : 'bg-white/40'
                                    }`}
                            />
                        ))}
                    </div>
                    <div className="absolute inset-y-0 left-0 flex items-center">
                        <button
                            type="button"
                            onClick={() => goTo('prev')}
                            className="m-4 rounded-full border border-white/70 bg-white/70 p-3 text-bark shadow-lg transition hover:bg-white"
                            aria-label="Previous photo"
                        >
                            ←
                        </button>
                    </div>
                    <div className="absolute inset-y-0 right-0 flex items-center">
                        <button
                            type="button"
                            onClick={() => goTo('next')}
                            className="m-4 rounded-full border border-white/70 bg-white/70 p-3 text-bark shadow-lg transition hover:bg-white"
                            aria-label="Next photo"
                        >
                            →
                        </button>
                    </div>
                    <div className="pointer-events-none absolute inset-0 border border-white/40" aria-hidden="true" />
                </div>
            </div>
        </section>
    );
}
