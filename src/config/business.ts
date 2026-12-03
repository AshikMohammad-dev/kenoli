export const business = {
  name: "Kenoli Beauty Lounge",
  category: "Beauty Salon · Hair Salon · Beauty & Personal Care",
  location: "Thrissur, Kerala, India",
  phone: "+91 92920 14425",
  phoneHref: "tel:+919292014425",
  whatsappNumber: "919292014425",
  whatsappHref: "https://wa.me/919292014425",
  tagline: "A new chapter in fashion begins",
  email: null as string | null,
  address: null as string | null,
  secondaryPhone: null as string | null,
  hours: null as string | null,
  instagram: "https://www.instagram.com/kenoli_beautylounge/",
  facebook: null as string | null,
  mapsUrl: null as string | null,
  mapEmbedUrl: null as string | null,
  demoMode: true,
  developerCredit: false
} as const;

export const ownerConfirmationItems = [
  "Complete street address and verified Google Maps pin",
  "Secondary contact number, email address, opening hours, and Facebook URL",
  "Approved Kenoli photography for hero, services, bridal, interior, gallery, and social sections",
  "Genuine customer testimonials and any before/after transformations",
  "Confirmed service menu, preferred service names, pricing, and availability policy"
] as const;

export const brand = {
  deepBurgundy: "#5C1025",
  wineRed: "#801D35",
  darkBurgundy: "#300B17",
  champagneGold: "#C6A46C",
  warmIvory: "#FAF7F2",
  softBlush: "#F3E5E7",
  charcoal: "#211B1D",
  white: "#FFFFFF"
} as const;

export const demoImages = {
  hero: "/images/kenoli/kenoli-hero.jpg",
  hair: "/images/kenoli/kenoli-hair.jpg",
  skin: "/images/kenoli/kenoli-skin.jpg",
  bridal: "/images/kenoli/kenoli-bridal.jpg",
  interior: "/images/kenoli/kenoli-interior.jpg"
} as const;
