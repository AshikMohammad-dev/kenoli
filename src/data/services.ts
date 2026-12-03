import { demoImages } from "@/config/business";

export type ServiceCategory = {
  id: "hair" | "skin" | "makeup";
  number: string;
  title: string;
  kicker: string;
  description: string;
  image: string;
  alt: string;
  options: string[];
};

export const services: ServiceCategory[] = [
  {
    id: "hair",
    number: "01",
    title: "Hair",
    kicker: "Shape, movement, shine",
    description: "From a considered refresh to occasion-ready styling, begin with a conversation about the look you want to live in.",
    image: demoImages.hair,
    alt: "Illustrative editorial image of glossy hair being styled in a burgundy salon setting",
    options: ["Hair styling enquiry", "Hair colour enquiry", "Hair treatment enquiry", "Occasion hairstyling enquiry"]
  },
  {
    id: "skin",
    number: "02",
    title: "Skin",
    kicker: "A softer kind of glow",
    description: "Thoughtful skincare rituals designed to leave you feeling refreshed, cared for, and more at home in your skin.",
    image: demoImages.skin,
    alt: "Illustrative editorial image of a calm facial skincare ritual",
    options: ["Skin consultation enquiry", "Facial treatment enquiry", "Grooming enquiry", "Manicure or pedicure enquiry"]
  },
  {
    id: "makeup",
    number: "03",
    title: "Makeup",
    kicker: "For the moment, and the memory",
    description: "Makeup that follows your features, your mood, and the occasion — with bridal and special-event enquiries welcomed.",
    image: demoImages.bridal,
    alt: "Illustrative editorial image of an elegant Indian bridal makeup look",
    options: ["Bridal makeup enquiry", "Engagement makeup enquiry", "Reception makeup enquiry", "Party or occasion makeup enquiry"]
  }
];
