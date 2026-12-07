export const site = {
  name: "Al Tamimi Travels",
  legalName: "Al Tamimi Travels",
  tagline: "Explore Kerala. Experience Happiness.",
  description:
    "Al Tamimi Travels is a Kerala-based travel agency in Mukkom, Kozhikode, crafting curated holiday packages, family trips, honeymoons and group tours across God's Own Country.",
  shortDescription:
    "Curated Kerala holidays, thoughtfully planned from Mukkom, Kozhikode.",
  phone: "+91 86065 44005",
  phoneHref: "tel:+918606544005",
  whatsappNumber: "918606544005",
  whatsapp: "+91 86065 44005",
  address: {
    street: "Mukkom",
    locality: "Kozhikode",
    region: "Kerala",
    postalCode: "673602",
    country: "India",
    full: "Mukkom, Kozhikode, Kerala 673602, India",
  },
  mapEmbed:
    "https://www.google.com/maps?q=Mukkom%2C%20Kozhikode%2C%20Kerala%20673602%2C%20India&z=13&output=embed",
  mapLink: "https://www.google.com/maps/search/?api=1&query=Mukkom%2C+Kozhikode%2C+Kerala+673602",
  hours: "Mon – Sun · 9:00 AM – 8:00 PM",
  socials: {
    instagram: "https://www.instagram.com/altamimitravels",
    facebook: "https://www.facebook.com/altamimitravels",
    tripadvisor: "https://www.tripadvisor.in/",
  },
  established: 2016,
} as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const defaultWhatsAppMessage =
  "Hello Al Tamimi Travels, I would like to plan a holiday in Kerala. Please share the details.";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/destinations", label: "Destinations" },
  { href: "/packages", label: "Packages" },
  { href: "/experiences", label: "Experiences" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
