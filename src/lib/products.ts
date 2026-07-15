export type ProductCategory =
  | "rings"
  | "necklaces"
  | "earrings"
  | "bracelets"
  | "wedding";

export type Product = {
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  materials: string;
  description: string;
  images: [string, string];
};

const unsplash = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`;

export const categoryLabels: Record<ProductCategory, string> = {
  rings: "Rings",
  necklaces: "Necklaces",
  earrings: "Earrings",
  bracelets: "Bracelets",
  wedding: "Wedding",
};

export const products: Product[] = [
  {
    slug: "aria-solitaire-ring",
    name: "Aria Solitaire Ring",
    category: "rings",
    price: 4200,
    materials: "Platinum, 1.2ct Round Brilliant Diamond",
    description:
      "A single stone, set high to catch every angle of light. Aria is cut for maximum brilliance and worn low on the finger for an heirloom silhouette.",
    images: [
      unsplash("photo-1605100804763-247f67b3557e"),
      unsplash("photo-1620656798579-1984d9e87df7"),
    ],
  },
  {
    slug: "noor-halo-ring",
    name: "Noor Halo Ring",
    category: "rings",
    price: 3850,
    materials: "18k Yellow Gold, Pavé Diamond Halo",
    description:
      "A center stone framed in a ring of pavé diamonds, warmed by 18k gold. Noor is designed to be stacked or worn alone.",
    images: [
      unsplash("photo-1584302179602-e4c3d3fd629d"),
      unsplash("photo-1608042314453-ae338d80c427"),
    ],
  },
  {
    slug: "celeste-gemstone-ring",
    name: "Celeste Gemstone Ring",
    category: "rings",
    price: 2600,
    materials: "18k Gold Vermeil, Mixed Natural Gemstones",
    description:
      "Signet-inspired bands set with hand-selected gemstones — turquoise, carnelian, and chalcedony — for a modern take on the family ring.",
    images: [
      unsplash("photo-1608042314453-ae338d80c427"),
      unsplash("photo-1584302179602-e4c3d3fd629d"),
    ],
  },
  {
    slug: "vow-eternity-band",
    name: "Vow Eternity Band",
    category: "rings",
    price: 1950,
    materials: "18k Gold, Polished Finish",
    description:
      "The essential band, reduced to its purest form. Comfort-fit interior and a mirror-polished face designed to be worn every day, indefinitely.",
    images: [
      unsplash("photo-1622398925373-3f91b1e275f5"),
      unsplash("photo-1620656798579-1984d9e87df7"),
    ],
  },
  {
    slug: "perle-strand-necklace",
    name: "Perle Strand Necklace",
    category: "necklaces",
    price: 5400,
    materials: "Akoya Pearl, 18k White Gold Clasp",
    description:
      "A single strand of hand-matched Akoya pearls, finished with an 18k white gold clasp set with a solitary diamond. Classic in the truest sense.",
    images: [
      unsplash("photo-1515562141207-7a88fb7ce338"),
      unsplash("photo-1506630448388-4e683c67ddb0"),
    ],
  },
  {
    slug: "lumiere-pendant-necklace",
    name: "Lumière Pendant Necklace",
    category: "necklaces",
    price: 2100,
    materials: "14k Gold, Bezel-Set Diamond",
    description:
      "A quiet pendant on a fine chain, made to layer or wear alone against the collarbone. Lumière catches light without demanding attention.",
    images: [
      unsplash("photo-1611652022419-a9419f74343d"),
      unsplash("photo-1610694955371-d4a3e0ce4b52"),
    ],
  },
  {
    slug: "saphir-layered-necklace",
    name: "Saphir Layered Necklace",
    category: "necklaces",
    price: 3300,
    materials: "18k Gold Vermeil, Blue Sapphire, Diamond Accents",
    description:
      "Two fine chains layered to one clasp — a faceted sapphire drop paired with a diamond-set crescent. Designed to move as you do.",
    images: [
      unsplash("photo-1599643478518-a784e5dc4c8f"),
      unsplash("photo-1601121141461-9d6647bca1ed"),
    ],
  },
  {
    slug: "solitaire-diamond-pendant",
    name: "Solitaire Diamond Pendant",
    category: "necklaces",
    price: 6800,
    materials: "Platinum, 0.75ct Cushion Diamond Cluster",
    description:
      "A cushion-cut diamond cluster set in platinum, suspended from a box-chain so fine it nearly disappears. The pendant does the talking.",
    images: [
      unsplash("photo-1589128777073-263566ae5e4d"),
      unsplash("photo-1506630448388-4e683c67ddb0"),
    ],
  },
  {
    slug: "vera-layered-necklace",
    name: "Vera Layered Necklace",
    category: "necklaces",
    price: 2850,
    materials: "14k Gold, Layered Chain Set",
    description:
      "Three chains of varying weight, soldered to a single clasp so they never tangle. Vera is designed to be worn as one piece, not assembled each morning.",
    images: [
      unsplash("photo-1531995811006-35cb42e1a022"),
      unsplash("photo-1610694955371-d4a3e0ce4b52"),
    ],
  },
  {
    slug: "saphira-drop-pendant",
    name: "Saphira Drop Pendant",
    category: "necklaces",
    price: 3600,
    materials: "18k Gold, Bezel-Set Blue Topaz",
    description:
      "A faceted blue topaz, bezel-set and left to swing freely from a fine box chain. Saphira catches color the way still water catches sky.",
    images: [
      unsplash("photo-1599643477877-530eb83abc8e"),
      unsplash("photo-1601121141461-9d6647bca1ed"),
    ],
  },
  {
    slug: "aurora-hoop-earrings",
    name: "Aurora Hoop Earrings",
    category: "earrings",
    price: 1800,
    materials: "18k Gold, Sculpted Hoop",
    description:
      "A sculpted, twist-form hoop in solid 18k gold — substantial enough to catch the eye, light enough to wear from morning to evening.",
    images: [
      unsplash("photo-1617038220319-276d3cfab638"),
      unsplash("photo-1617038260897-41a1f14a8ca0"),
    ],
  },
  {
    slug: "torsade-hoop-earrings",
    name: "Torsade Hoop Earrings",
    category: "earrings",
    price: 1650,
    materials: "18k Gold Vermeil, Rope Twist",
    description:
      "A rope-twist hoop inspired by antique cable chain. Torsade is finished by hand to keep every twist slightly, deliberately imperfect.",
    images: [
      unsplash("photo-1617038260897-41a1f14a8ca0"),
      unsplash("photo-1617038220319-276d3cfab638"),
    ],
  },
  {
    slug: "camee-stud-earrings",
    name: "Camée Stud Earrings",
    category: "earrings",
    price: 1450,
    materials: "18k Gold, Vintage Filigree, Cubic Zirconia",
    description:
      "A filigree flower stud with a pavé-set center stone, cast from a Victorian-era mold we've kept in the atelier since the beginning.",
    images: [
      unsplash("photo-1626784215021-2e39ccf971cd"),
      unsplash("photo-1617038220319-276d3cfab638"),
    ],
  },
  {
    slug: "meridian-drop-earrings",
    name: "Meridian Drop Earrings",
    category: "earrings",
    price: 2200,
    materials: "14k Gold, Drop Chain with Floral Motif",
    description:
      "A slender gold drop that moves with you, finished with a small floral clasp at the ear. Meridian is subtle from the front, alive from every other angle.",
    images: [
      unsplash("photo-1603974372039-adc49044b6bd"),
      unsplash("photo-1617038260897-41a1f14a8ca0"),
    ],
  },
  {
    slug: "eclat-tennis-bracelet",
    name: "Éclat Tennis Bracelet",
    category: "bracelets",
    price: 8900,
    materials: "18k White Gold, 5ct Total Diamond Weight",
    description:
      "A continuous line of matched round brilliants in a four-prong setting. Éclat is the bracelet you reach for when the occasion calls for one.",
    images: [
      unsplash("photo-1573408301185-9146fe634ad0"),
      unsplash("photo-1596944924616-7b38e7cfac36"),
    ],
  },
  {
    slug: "rosalind-bangle-bracelet",
    name: "Rosalind Bangle Bracelet",
    category: "bracelets",
    price: 4750,
    materials: "18k Rose Gold, Pavé Diamond Motifs",
    description:
      "A hinged bangle in warm rose gold, set with a repeating motif of pavé diamonds. Rosalind sits close to the wrist for an heirloom fit.",
    images: [
      unsplash("photo-1611591437281-460bfbe1220a"),
      unsplash("photo-1596944924616-7b38e7cfac36"),
    ],
  },
  {
    slug: "chevalier-chain-bracelet",
    name: "Chevalier Chain Bracelet",
    category: "bracelets",
    price: 3100,
    materials: "18k Gold, Curb Chain Link",
    description:
      "An oversized curb chain in solid gold, weighted enough to sit still on the wrist. Chevalier is built for daily wear, not the display case.",
    images: [
      unsplash("photo-1602173574767-37ac01994b2a"),
      unsplash("photo-1573408301185-9146fe634ad0"),
    ],
  },
  {
    slug: "promise-bridal-ring-set",
    name: "Promise Bridal Ring Set",
    category: "wedding",
    price: 5600,
    materials: "14k Gold, Pavé Diamond Stacking Bands (Set of 3)",
    description:
      "Three bands — one plain, two pavé — designed to be worn together or apart. A modern answer to the traditional wedding set.",
    images: [
      unsplash("photo-1543294001-f7cd5d7fb516"),
      unsplash("photo-1608042314453-ae338d80c427"),
    ],
  },
  {
    slug: "rose-sapphire-engagement-ring",
    name: "Rosé Sapphire Engagement Ring",
    category: "wedding",
    price: 7200,
    materials: "18k Rose Gold, Pink Sapphire, Diamond Halo",
    description:
      "A cushion-cut pink sapphire, chosen for a color that won't date, ringed in diamond and set in warm rose gold. One of a kind by nature of the stone.",
    images: [
      unsplash("photo-1603561596112-0a132b757442"),
      unsplash("photo-1584302179602-e4c3d3fd629d"),
    ],
  },
  {
    slug: "belle-bridal-layering-set",
    name: "Belle Bridal Layering Set",
    category: "wedding",
    price: 4300,
    materials: "18k Gold, Bridal Necklace & Ring Layering Set",
    description:
      "A fine chain necklace and two slim rings, sold as a set for the day itself and every anniversary after. Each piece also stands on its own.",
    images: [
      unsplash("photo-1600721391689-2564bb8055de"),
      unsplash("photo-1596944924616-7b38e7cfac36"),
    ],
  },
  {
    slug: "reine-diamond-collar-necklace",
    name: "Reine Diamond Collar Necklace",
    category: "wedding",
    price: 12500,
    materials: "Platinum, Diamond Collar, 8ct Total Weight",
    description:
      "A statement collar of graduated diamonds in platinum, built for the aisle and every gala after it. Our most requested bridal commission.",
    images: [
      unsplash("photo-1618403088890-3d9ff6f4c8b1"),
      unsplash("photo-1515562141207-7a88fb7ce338"),
    ],
  },
];

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, count = 4) {
  const sameCategory = products.filter(
    (p) => p.category === product.category && p.slug !== product.slug
  );
  const rest = products.filter(
    (p) => p.category !== product.category && p.slug !== product.slug
  );
  return [...sameCategory, ...rest].slice(0, count);
}

export const heroImage = unsplash("photo-1601121141461-9d6647bca1ed", 2400);

export const lifestyleImages = {
  modelRingNecklace: unsplash("photo-1620656798579-1984d9e87df7"),
  modelHandsBraceletRing: unsplash("photo-1596944924616-7b38e7cfac36"),
  modelNecklaceCloseup: unsplash("photo-1610694955371-d4a3e0ce4b52"),
  hangingNecklaces: unsplash("photo-1506630448388-4e683c67ddb0"),
  boutiqueInterior: unsplash("photo-1571908599407-cdb918ed83bf"),
  goldMaterials: unsplash("photo-1610375461246-83df859d849d"),
  reineCollarNecklace: unsplash("photo-1618403088890-3d9ff6f4c8b1", 2400),
  eclatBracelet: unsplash("photo-1573408301185-9146fe634ad0", 2400),
  bridalModelWhite: unsplash("photo-1600721391689-2564bb8055de", 2400),
  earringsDramaticLight: unsplash("photo-1617038220319-276d3cfab638", 2400),
};

// Curated rotation for the homepage hero — real, hand-verified jewelry
// photography spanning every category for maximum variety.
export const heroSlides: { image: string; alt: string }[] = [
  { image: heroImage, alt: "Ornate gold necklace and earrings on black" },
  {
    image: unsplash("photo-1618403088890-3d9ff6f4c8b1", 2400),
    alt: "Diamond collar necklace on display",
  },
  {
    image: unsplash("photo-1573408301185-9146fe634ad0", 2400),
    alt: "Diamond tennis bracelet on black",
  },
  {
    image: unsplash("photo-1626784215021-2e39ccf971cd", 2400),
    alt: "Ornate gold stud earrings on black",
  },
  {
    image: unsplash("photo-1617038220319-276d3cfab638", 2400),
    alt: "Gold hoop earrings in dramatic light",
  },
  {
    image: unsplash("photo-1543294001-f7cd5d7fb516", 2400),
    alt: "Stacked diamond and gold bridal rings",
  },
  {
    image: unsplash("photo-1600721391689-2564bb8055de", 2400),
    alt: "Bride wearing layered gold necklaces",
  },
  {
    image: unsplash("photo-1620656798579-1984d9e87df7", 2400),
    alt: "Model wearing a gold ring and necklace",
  },
  {
    image: unsplash("photo-1610694955371-d4a3e0ce4b52", 2400),
    alt: "Necklace detail on model's neckline",
  },
  {
    image: unsplash("photo-1602173574767-37ac01994b2a", 2400),
    alt: "Chunky gold chain bracelet",
  },
  {
    image: unsplash("photo-1603561596112-0a132b757442", 2400),
    alt: "Pink sapphire engagement ring",
  },
  {
    image: unsplash("photo-1617038260897-41a1f14a8ca0", 2400),
    alt: "Twisted gold hoop earrings in sunlight",
  },
];
