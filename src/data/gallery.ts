import { demoImages } from "@/config/business";

export type GalleryItem = {
  id: string;
  category: "Hair" | "Skin" | "Makeup" | "Bridal" | "Salon Interiors";
  title: string;
  image: string;
  alt: string;
  size: "tall" | "wide" | "standard";
};

export const galleryItems: GalleryItem[] = [
  { id: "hair-editorial", category: "Hair", title: "Light, shape, movement", image: demoImages.hair, alt: "Illustrative hair styling campaign photograph", size: "tall" },
  { id: "bridal-editorial", category: "Bridal", title: "A quiet bridal glow", image: demoImages.bridal, alt: "Illustrative Indian bridal beauty campaign photograph", size: "standard" },
  { id: "interior-editorial", category: "Salon Interiors", title: "A room to exhale", image: demoImages.interior, alt: "Illustrative boutique salon interior photograph", size: "wide" },
  { id: "skin-editorial", category: "Skin", title: "The ritual of care", image: demoImages.skin, alt: "Illustrative skincare ritual campaign photograph", size: "standard" },
  { id: "hero-editorial", category: "Makeup", title: "Your signature, elevated", image: demoImages.hero, alt: "Illustrative beauty campaign portrait in a burgundy setting", size: "tall" }
];

export const galleryFilters = ["All", "Hair", "Skin", "Makeup", "Bridal", "Salon Interiors"] as const;
