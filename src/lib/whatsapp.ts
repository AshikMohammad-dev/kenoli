import { business } from "@/config/business";

export function makeWhatsAppUrl(message: string) {
  return `${business.whatsappHref}?text=${encodeURIComponent(message)}`;
}

export function makeGeneralEnquiryUrl() {
  return makeWhatsAppUrl(`Hello ${business.name},\n\nI would like to enquire about your beauty services in Thrissur.\n\nPlease share the next steps. Thank you!`);
}

const serviceMessages: Record<string, string> = {
  hair: "I am interested in your hair services. Could you share the styling, colour, and treatment options with their prices?",
  "hair styling": "I would like to enquire about hair styling. Could you share the styling options, pricing, and how to book?",
  "hair colour": "I am interested in hair colour. Could you share the colour services, pricing, and whether I should book a consultation?",
  "hair treatment": "I would like to know about hair treatments. Could you share the available options, pricing, and how to choose the right treatment?",
  "occasion hairstyling": "I am looking for hairstyling for a special occasion. Could you share the available styles, pricing, and booking details?",
  skin: "I am interested in your skin services. Could you share the consultation, facial, and grooming options with their prices?",
  "skin consultation": "I would like to book a skin consultation. Could you share the available times and consultation details?",
  "facial treatment": "I am interested in a facial treatment. Could you share the available treatments, pricing, and appointment details?",
  grooming: "I would like to enquire about grooming services. Could you share the available options and pricing?",
  "manicure or pedicure": "I am interested in manicure or pedicure services. Could you share the options, pricing, and appointment availability?",
  makeup: "I am interested in makeup services. Could you share the looks available for different occasions, along with pricing and booking details?",
  "bridal makeup": "I am enquiring about bridal makeup. Could you share your bridal packages, pricing, and availability for my wedding date?",
  "engagement makeup": "I am interested in makeup for an engagement. Could you share the available looks, pricing, and booking details?",
  "reception makeup": "I am enquiring about reception makeup. Could you share the available looks, pricing, and appointment availability?",
  "party or occasion makeup": "I am looking for makeup for a party or special occasion. Could you share the available looks and pricing?"
};

export function makeServiceEnquiryUrl(service: string) {
  const serviceName = service.trim().replace(/\s+enquiry$/i, "").toLowerCase();
  const message = serviceMessages[serviceName] ?? `I would like to enquire about ${service}. Could you share the available options, pricing, and booking details?`;
  return makeWhatsAppUrl(`Hello ${business.name},\n\n${message}\n\nThank you!`);
}
