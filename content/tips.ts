export type TipHighlight = {
  title: string;
  detail: string;
};

export type TipStep = {
  title: string;
  description: string;
  prompt?: string;
};

export type TipChecklist = {
  label: string;
  href: string;
};

export type TipContent = {
  slug: string;
  title: string;
  promise: string;
  readTime: string;
  heroEyebrow: string;
  summary: string;
  ctaLabel: string;
  ctaHref: string;
  takeaways: TipHighlight[];
  steps: TipStep[];
  checklist?: TipChecklist;
  shareCopy: string;
  hashtags: string[];
};

const hydrationRitual: TipContent = {
  slug: "hydration-ritual",
  title: "Slow hydration ritual for steady energy",
  promise:
    "Layer electrolytes, citrus, and mindful breathing so your cells feel nourished before the day speeds up.",
  readTime: "4 min",
  heroEyebrow: "Tip 01",
  summary:
    "This gentle protocol opens your morning with a mineral-rich tonic, lymphatic movement, and grounding breath so caffeine becomes optional. Use it on busy clinic days or before client calls to stay bright yet calm.",
  ctaLabel: "Book a personalised plan",
  ctaHref: "/#contact",
  takeaways: [
    {
      title: "Minerals first",
      detail: "Trace minerals wake up enzyme pathways and help cortisol stay smooth so your first meal lands better.",
    },
    {
      title: "Gentle movement",
      detail: "Lymph brushing and diaphragmatic breaths move overnight stagnation and support digestion.",
    },
    {
      title: "Savour ritual",
      detail: "Turning hydration into ceremony trains the nervous system to expect steadiness instead of spikes.",
    },
  ],
  steps: [
    {
      title: "Layer your tonic",
      description:
        "In a 500ml glass, combine filtered water, a pinch of Celtic sea salt, 1 tsp raw honey, and the juice of half a lemon. Stir slowly until dissolved.",
      prompt: "Notice how the colour shifts as minerals disperse.",
    },
    {
      title: "Wake lymph flow",
      description:
        "While sipping, dry brush from ankles toward the heart for 2 minutes, then tap gently over the thymus to stimulate immune tone.",
      prompt: "Keep shoulders relaxed and jaw soft.",
    },
    {
      title: "Anchor breath",
      description:
        "Stand tall, inhale for 4 counts, hold for 4, exhale for 6. Repeat five rounds, letting the final sip follow your exhale.",
      prompt: "Feel your ribs expand sideways rather than lifting up.",
    },
    {
      title: "Plan nourishment",
      description:
        "Before caffeine, decide on a protein-rich breakfast and add one hydrating food (steamed greens, chia pudding, berries). Jot it in your journal or phone notes.",
      prompt: "Ask: what would help me feel bright and grounded by noon?",
    },
  ],
  shareCopy:
    "Build a slow hydration ritual: minerals + mindful breath before your first coffee keep cortisol steady and energy clear.",
  hashtags: ["#renourishritual", "#naturopathicnutrition", "#hydration"],
};

export const tips: TipContent[] = [hydrationRitual];

export const tipSlugs = tips.map((tip) => tip.slug);

export const tipMap = new Map(tips.map((tip) => [tip.slug, tip] as const));

export function getTipBySlug(slug: string): TipContent | undefined {
  return tipMap.get(slug);
}
