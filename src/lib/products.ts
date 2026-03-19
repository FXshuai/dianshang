export type Product = {
  slug: string;
  name: string;
  price: number;
  compareAtPrice?: number;
  description: string;
  tags: string[];
  series: string[];
  image: { src: string; alt: string };
  buyLinks?: Record<string, string>;
};

export const products: Product[] = [
  {
    slug: "panda-hoodie-classic",
    name: "Panda Hoodie · Classic",
    price: 39,
    compareAtPrice: 59,
    description:
      "Heavyweight fleece with a relaxed fit. Soft feel, clean stitching, and a minimal front mark.",
    tags: ["Hoodies", "Best Seller"],
    series: ["hoodies"],
    image: { src: "/products/hoodie.svg", alt: "Panda Hoodie" },
    buyLinks: {},
  },
  {
    slug: "panda-hoodie-zip",
    name: "Panda Hoodie · Zip",
    price: 45,
    compareAtPrice: 69,
    description:
      "Zip hoodie with a clean silhouette. Brushed interior and sturdy zipper.",
    tags: ["Hoodies"],
    series: ["hoodies"],
    image: { src: "/products/hoodie.svg", alt: "Zip Hoodie" },
    buyLinks: {},
  },
  {
    slug: "panda-hoodie-oversize",
    name: "Panda Hoodie · Oversize",
    price: 49,
    description:
      "Oversized fit for comfort. Slight drop-shoulder and premium ribbing.",
    tags: ["Hoodies"],
    series: ["hoodies"],
    image: { src: "/products/hoodie.svg", alt: "Oversized Hoodie" },
    buyLinks: {},
  },
  {
    slug: "panda-hoodie-embroidered",
    name: "Panda Hoodie · Embroidered",
    price: 52,
    compareAtPrice: 78,
    description:
      "Signature embroidery with a subtle shine. Built for daily wear.",
    tags: ["Hoodies", "Premium"],
    series: ["hoodies"],
    image: { src: "/products/hoodie.svg", alt: "Embroidered Hoodie" },
    buyLinks: {},
  },
  {
    slug: "panda-hoodie-heavyweight",
    name: "Panda Hoodie · Heavyweight",
    price: 55,
    description:
      "Extra-thick fleece for colder days. Durable seams and soft finish.",
    tags: ["Hoodies"],
    series: ["hoodies"],
    image: { src: "/products/hoodie.svg", alt: "Heavyweight Hoodie" },
    buyLinks: {},
  },
  {
    slug: "panda-hoodie-cropped",
    name: "Panda Hoodie · Cropped",
    price: 44,
    description:
      "Cropped hoodie for a modern fit. Soft fleece and clean finish.",
    tags: ["Hoodies", "New"],
    series: ["hoodies"],
    image: { src: "/products/hoodie.svg", alt: "Cropped Hoodie" },
    buyLinks: {},
  },

  {
    slug: "panda-tee-core",
    name: "Panda Tee · Core",
    price: 19,
    description:
      "Everyday tee made to last. Smooth cotton, modern cut, and easy layering.",
    tags: ["Tees"],
    series: ["tees"],
    image: { src: "/products/tee.svg", alt: "Panda Tee" },
    buyLinks: {},
  },
  {
    slug: "panda-tee-relaxed",
    name: "Panda Tee · Relaxed",
    price: 22,
    compareAtPrice: 29,
    description:
      "Relaxed fit with a heavier drape. Great for layering and street looks.",
    tags: ["Tees"],
    series: ["tees"],
    image: { src: "/products/tee.svg", alt: "Relaxed Tee" },
    buyLinks: {},
  },
  {
    slug: "panda-tee-graphic",
    name: "Panda Tee · Graphic",
    price: 24,
    description:
      "Minimal graphic print with soft hand feel. Holds shape after wash.",
    tags: ["Tees", "New"],
    series: ["tees"],
    image: { src: "/products/tee.svg", alt: "Graphic Tee" },
    buyLinks: {},
  },
  {
    slug: "panda-tee-long-sleeve",
    name: "Panda Tee · Long Sleeve",
    price: 28,
    compareAtPrice: 35,
    description:
      "Long sleeve tee for cooler seasons. Clean cuff finish and comfy fit.",
    tags: ["Tees"],
    series: ["tees"],
    image: { src: "/products/tee.svg", alt: "Long Sleeve Tee" },
    buyLinks: {},
  },
  {
    slug: "panda-tee-premium",
    name: "Panda Tee · Premium",
    price: 29,
    description:
      "Premium cotton with a smooth surface. Slightly structured silhouette.",
    tags: ["Tees", "Premium"],
    series: ["tees"],
    image: { src: "/products/tee.svg", alt: "Premium Tee" },
    buyLinks: {},
  },
  {
    slug: "panda-tee-pocket",
    name: "Panda Tee · Pocket",
    price: 23,
    description:
      "Pocket tee with a clean stitch line. Easy fit and durable fabric.",
    tags: ["Tees"],
    series: ["tees"],
    image: { src: "/products/tee.svg", alt: "Pocket Tee" },
    buyLinks: {},
  },

  {
    slug: "panda-cap-classic",
    name: "Panda Cap · Classic",
    price: 16,
    description:
      "A classic cap with a low profile. Adjustable strap and subtle embroidery.",
    tags: ["Caps"],
    series: ["caps"],
    image: { src: "/products/cap.svg", alt: "Panda Cap" },
    buyLinks: {},
  },
  {
    slug: "panda-cap-structured",
    name: "Panda Cap · Structured",
    price: 18,
    compareAtPrice: 24,
    description:
      "Structured crown with a clean front panel. Crisp profile, easy styling.",
    tags: ["Caps"],
    series: ["caps"],
    image: { src: "/products/cap.svg", alt: "Structured Cap" },
    buyLinks: {},
  },
  {
    slug: "panda-cap-vintage",
    name: "Panda Cap · Vintage",
    price: 19,
    description:
      "Washed fabric for a worn-in feel. Soft brim and subtle stitching.",
    tags: ["Caps"],
    series: ["caps"],
    image: { src: "/products/cap.svg", alt: "Vintage Cap" },
    buyLinks: {},
  },
  {
    slug: "panda-cap-two-tone",
    name: "Panda Cap · Two-Tone",
    price: 20,
    compareAtPrice: 26,
    description:
      "Two-tone panel design. Adjustable strap and breathable eyelets.",
    tags: ["Caps", "New"],
    series: ["caps"],
    image: { src: "/products/cap.svg", alt: "Two-Tone Cap" },
    buyLinks: {},
  },
  {
    slug: "panda-cap-mini-logo",
    name: "Panda Cap · Mini Logo",
    price: 21,
    description:
      "Tiny embroidered logo for a minimal look. Comfortable fit all day.",
    tags: ["Caps", "Premium"],
    series: ["caps"],
    image: { src: "/products/cap.svg", alt: "Mini Logo Cap" },
    buyLinks: {},
  },
  {
    slug: "panda-cap-mesh",
    name: "Panda Cap · Mesh",
    price: 17,
    description:
      "Breathable mesh cap for warm days. Lightweight and easy to wear.",
    tags: ["Caps"],
    series: ["caps"],
    image: { src: "/products/cap.svg", alt: "Mesh Cap" },
    buyLinks: {},
  },

  {
    slug: "panda-tote-canvas",
    name: "Panda Tote · Canvas",
    price: 14,
    description:
      "Durable canvas tote for daily carry. Reinforced handles and roomy interior.",
    tags: ["Totes"],
    series: ["totes"],
    image: { src: "/products/tote.svg", alt: "Panda Tote" },
    buyLinks: {},
  },
  {
    slug: "panda-tote-zip",
    name: "Panda Tote · Zip",
    price: 16,
    compareAtPrice: 22,
    description:
      "Zip-top tote for secure carry. Inner pocket and sturdy handles.",
    tags: ["Totes"],
    series: ["totes"],
    image: { src: "/products/tote.svg", alt: "Zip Tote" },
    buyLinks: {},
  },
  {
    slug: "panda-tote-mini",
    name: "Panda Tote · Mini",
    price: 12,
    description:
      "Compact tote for essentials. Light weight and easy daily use.",
    tags: ["Totes"],
    series: ["totes"],
    image: { src: "/products/tote.svg", alt: "Mini Tote" },
    buyLinks: {},
  },
  {
    slug: "panda-tote-large",
    name: "Panda Tote · Large",
    price: 18,
    compareAtPrice: 26,
    description:
      "Extra room for laptop and daily gear. Reinforced base and seams.",
    tags: ["Totes", "Best Seller"],
    series: ["totes"],
    image: { src: "/products/tote.svg", alt: "Large Tote" },
    buyLinks: {},
  },
  {
    slug: "panda-tote-premium",
    name: "Panda Tote · Premium",
    price: 20,
    description:
      "Premium canvas and better hardware. A clean look with longer life.",
    tags: ["Totes", "Premium"],
    series: ["totes"],
    image: { src: "/products/tote.svg", alt: "Premium Tote" },
    buyLinks: {},
  },
  {
    slug: "panda-tote-utility",
    name: "Panda Tote · Utility",
    price: 19,
    compareAtPrice: 27,
    description:
      "Utility tote with extra pockets. Built for daily carry and travel.",
    tags: ["Totes", "New"],
    series: ["totes"],
    image: { src: "/products/tote.svg", alt: "Utility Tote" },
    buyLinks: {},
  },

  // Standalone series: apparel (5)
  {
    slug: "panda-sweatpants",
    name: "Panda Sweatpants",
    price: 34,
    compareAtPrice: 49,
    description:
      "Comfort sweatpants with tapered leg. Soft feel and clean seam lines.",
    tags: ["Apparel"],
    series: ["apparel"],
    image: { src: "/products/hoodie.svg", alt: "Sweatpants" },
    buyLinks: {},
  },
  {
    slug: "panda-joggers",
    name: "Panda Joggers",
    price: 36,
    description:
      "Everyday joggers with elastic cuffs. Great for daily wear and travel.",
    tags: ["Apparel"],
    series: ["apparel"],
    image: { src: "/products/hoodie.svg", alt: "Joggers" },
    buyLinks: {},
  },
  {
    slug: "panda-jacket-light",
    name: "Panda Light Jacket",
    price: 42,
    compareAtPrice: 58,
    description:
      "Lightweight jacket with a clean silhouette. Easy layering piece.",
    tags: ["Apparel", "New"],
    series: ["apparel"],
    image: { src: "/products/hoodie.svg", alt: "Light Jacket" },
    buyLinks: {},
  },
  {
    slug: "panda-knit",
    name: "Panda Knit Sweater",
    price: 46,
    description:
      "Soft knit sweater with minimal branding. Comfortable and warm.",
    tags: ["Apparel", "Premium"],
    series: ["apparel"],
    image: { src: "/products/hoodie.svg", alt: "Knit Sweater" },
    buyLinks: {},
  },
  {
    slug: "panda-shirt",
    name: "Panda Button Shirt",
    price: 32,
    description:
      "Crisp shirt with an easy fit. Works for smart casual outfits.",
    tags: ["Apparel"],
    series: ["apparel"],
    image: { src: "/products/tee.svg", alt: "Button Shirt" },
    buyLinks: {},
  },
  {
    slug: "panda-shorts",
    name: "Panda Shorts",
    price: 24,
    compareAtPrice: 32,
    description:
      "Everyday shorts with a relaxed fit. Lightweight and comfortable.",
    tags: ["Apparel", "New"],
    series: ["apparel"],
    image: { src: "/products/tee.svg", alt: "Shorts" },
    buyLinks: {},
  },

  // Standalone series: accessories (5)
  {
    slug: "panda-socks",
    name: "Panda Socks",
    price: 8,
    compareAtPrice: 12,
    description:
      "Comfort socks with reinforced heel and toe. Soft and breathable.",
    tags: ["Accessories"],
    series: ["accessories"],
    image: { src: "/products/cap.svg", alt: "Socks" },
    buyLinks: {},
  },
  {
    slug: "panda-belt",
    name: "Panda Belt",
    price: 15,
    description:
      "Minimal belt with sturdy buckle. Designed for daily use.",
    tags: ["Accessories"],
    series: ["accessories"],
    image: { src: "/products/cap.svg", alt: "Belt" },
    buyLinks: {},
  },
  {
    slug: "panda-wallet",
    name: "Panda Wallet",
    price: 18,
    compareAtPrice: 28,
    description:
      "Slim wallet with multiple slots. Durable material and clean edges.",
    tags: ["Accessories", "Premium"],
    series: ["accessories"],
    image: { src: "/products/tote.svg", alt: "Wallet" },
    buyLinks: {},
  },
  {
    slug: "panda-keychain",
    name: "Panda Keychain",
    price: 6,
    description:
      "Small metal keychain with subtle mark. Great add-on accessory.",
    tags: ["Accessories"],
    series: ["accessories"],
    image: { src: "/products/tote.svg", alt: "Keychain" },
    buyLinks: {},
  },
  {
    slug: "panda-beanie",
    name: "Panda Beanie",
    price: 12,
    description:
      "Warm beanie with a fold-up cuff. Soft knit and clean look.",
    tags: ["Accessories", "New"],
    series: ["accessories"],
    image: { src: "/products/cap.svg", alt: "Beanie" },
    buyLinks: {},
  },
  {
    slug: "panda-scarf",
    name: "Panda Scarf",
    price: 14,
    description:
      "Soft scarf for colder days. Minimal style and easy pairing.",
    tags: ["Accessories"],
    series: ["accessories"],
    image: { src: "/products/tote.svg", alt: "Scarf" },
    buyLinks: {},
  },
];

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug) ?? null;
}

