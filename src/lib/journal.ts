import { getProductBySlug, heroImage, lifestyleImages } from "./products";

const engagementRingImage =
  getProductBySlug("rose-sapphire-engagement-ring")?.images[0] ?? heroImage;

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  coverImage: string;
  content: string[];
};

export const articles: Article[] = [
  {
    slug: "vermeil-vs-solid-gold",
    title: "Vermeil, Gold-Filled, or Solid Gold: What's the Difference?",
    excerpt:
      "Three terms that get used interchangeably in jewelry marketing, and what each one actually means for how a piece wears over time.",
    category: "Guides",
    date: "2026-05-12",
    readTime: "4 min read",
    coverImage: lifestyleImages.goldMaterials,
    content: [
      "Walk through any jewelry site and you'll see \"gold vermeil,\" \"gold-filled,\" and \"solid gold\" used almost interchangeably. They are not the same thing, and the difference matters for how a piece ages.",
      "Vermeil is a thick layer of at least 2.5 microns of gold (usually 14k or 18k) plated over sterling silver. It's the industry standard for accessible fine jewelry — durable with reasonable care, but the base metal is silver underneath, not gold.",
      "Gold-filled pieces use a mechanically bonded layer of gold over a brass core — thicker than typical plating, but still not solid gold through and through.",
      "Solid gold is gold alloy all the way through, at whatever karat is stamped inside the band. It costs more, but it never flakes, tarnishes, or reveals a different metal underneath, no matter how many decades it's worn.",
      "At Maison Averil, our vermeil pieces use a heavier gold layer than the legal minimum, and our solid gold pieces are cast in-house at 14k or 18k. Every product page notes exactly which you're getting, so there's never a surprise a year in.",
    ],
  },
  {
    slug: "how-to-layer-necklaces",
    title: "How to Layer Necklaces Without It Looking Accidental",
    excerpt:
      "A short guide to chain lengths, proportion, and the one rule that makes layered necklaces look intentional instead of tangled.",
    category: "Styling",
    date: "2026-04-03",
    readTime: "3 min read",
    coverImage: lifestyleImages.modelNecklaceCloseup,
    content: [
      "Layering necklaces is simple in theory and easy to get wrong in practice. The difference between \"styled\" and \"tangled\" usually comes down to three things: length, weight, and restraint.",
      "Start with length. A good layered look uses at least a two-inch difference between each chain — a 14\" choker, a 16\" princess length, and an 18–20\" pendant is a reliable formula that won't overlap or catch on itself.",
      "Vary the weight, not just the length. Pair one fine chain with one chain that has visible texture or a pendant — two identical delicate chains tend to disappear into each other rather than reading as a deliberate layer.",
      "Stop at three. Once you're past three necklaces, the eye stops reading them individually. If you want more presence, choose one piece with more visual weight rather than adding a fourth chain.",
      "Our Vera Layered Necklace is soldered into a single clasp for exactly this reason — the hardest part of layering, done once, by us.",
    ],
  },
  {
    slug: "inside-lost-wax-casting",
    title: "Inside the Lost-Wax Casting Process",
    excerpt:
      "A technique that hasn't fundamentally changed in over a century — how a hand-carved wax model becomes a finished piece of gold.",
    category: "Craft",
    date: "2026-03-18",
    readTime: "5 min read",
    coverImage: lifestyleImages.hangingNecklaces,
    content: [
      "Most fine jewelry, including nearly everything in our collection, begins its life as wax, not metal.",
      "A goldsmith carves or 3D-prints a precise model of the design, then attaches it to a wax \"tree\" alongside several other models. The tree is encased in a plaster-like investment material and left to cure.",
      "The mold is heated in a kiln until the wax melts and drains away entirely — this is the \"lost wax\" the process is named for — leaving a hollow cavity in the exact shape of the piece.",
      "Molten gold or platinum is poured into that cavity under vacuum or centrifugal force, filling every detail the wax held. Once cooled, the investment material is broken away to reveal the raw casting.",
      "What comes out of the mold is rough — the polishing, stone-setting, and finishing that follows is often more time-consuming than the casting itself. A single ring can take a goldsmith six to ten hours of bench work after casting, before it's ready to leave the atelier.",
    ],
  },
  {
    slug: "choosing-an-engagement-stone",
    title: "A Practical Guide to Choosing an Engagement Ring Stone",
    excerpt:
      "Cut, clarity, and color explained without the sales pitch — plus when a sapphire or lab-grown diamond makes more sense than a mined one.",
    category: "Guides",
    date: "2026-02-21",
    readTime: "6 min read",
    coverImage: engagementRingImage,
    content: [
      "The \"Four Cs\" — cut, color, clarity, and carat — get the most attention, but they're not equally important to how a stone actually looks on the hand.",
      "Cut matters most. A well-cut stone one grade lower in color or clarity will almost always look better than a poorly cut stone with a higher grade on paper, because cut determines how much light the stone returns to the eye.",
      "Clarity below VS2 is rarely visible without magnification in stones under two carats — paying a premium for flawless clarity on a smaller stone is often paying for a number nobody will ever see.",
      "Color is the most personal choice. Traditional colorless diamonds remain the classic option, but sapphires, morganite, and lab-grown diamonds are increasingly common — for durability, budget, or simply for a color that feels more personal than white.",
      "Whatever you choose, ask for the stone's certification and, if it's mined, its country of origin. A reputable jeweler will have both ready without being asked twice.",
    ],
  },
  {
    slug: "caring-for-jewelry-through-the-seasons",
    title: "Caring for Your Jewelry Through the Seasons",
    excerpt:
      "Sunscreen, chlorine, and cold weather all affect jewelry differently. A few habits that keep pieces looking new for decades.",
    category: "Care",
    date: "2026-01-09",
    readTime: "4 min read",
    coverImage: lifestyleImages.modelHandsBraceletRing,
    content: [
      "Summer is hardest on jewelry, not because of heat, but because of what goes on skin alongside it. Sunscreen and chlorine both dull the surface of gold and can loosen prong settings over repeated exposure — take rings and bracelets off before applying sunscreen or getting in a pool.",
      "In winter, dry air makes hands shrink slightly, which is when rings are most likely to slip off unnoticed — a good moment for a quick sizing check, especially with tension or channel-set rings.",
      "Perfume and lotion should go on before jewelry, not after. Both leave a residue that dulls stones and darkens the recesses of detailed metalwork over time.",
      "Store pieces separately — a jewelry roll or lined box prevents chains from tangling and stops harder stones like sapphire from scratching softer metals like gold in a drawer.",
      "Beyond that, an annual professional clean and inspection catches loose prongs and worn clasps before they become a lost stone. It's complimentary for life at our atelier, on any piece we've made.",
    ],
  },
];

export function getArticleBySlug(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export function getRelatedArticles(article: Article, count = 3) {
  return articles.filter((a) => a.slug !== article.slug).slice(0, count);
}
