export type Experience = {
  slug: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  destinationSlug: string;
  destinationLabel: string;
  icon: "waves" | "leaf" | "binoculars" | "droplets" | "sunset" | "utensils" | "sparkles" | "flower";
};

export const experiences: Experience[] = [
  {
    slug: "backwater-houseboat-days",
    title: "Backwater houseboat days",
    description:
      "Drift through canals and paddy fields on a private houseboat, with Kerala meals cooked on board and the water lapping you to sleep.",
    image: "/images/houseboat.jpg",
    imageAlt: "Traditional Kerala houseboat cruising through the Alappuzha backwaters",
    destinationSlug: "alleppey",
    destinationLabel: "Alappuzha",
    icon: "waves",
  },
  {
    slug: "tea-trail-mornings",
    title: "Tea trail mornings",
    description:
      "Walk between bright green tea bushes, meet the pickers and taste the high-range teas that made Munnar famous.",
    image: "/images/tea-picker.jpg",
    imageAlt: "Tea picker at work in a Munnar tea plantation",
    destinationSlug: "tea-plantations",
    destinationLabel: "Munnar",
    icon: "leaf",
  },
  {
    slug: "wildlife-and-forest-safaris",
    title: "Wildlife & forest safaris",
    description:
      "Boat safaris on Periyar Lake, quiet jeep tracks in Gavi and the chance to see elephants, gaur and hornbills in the wild.",
    image: "/images/periyar-wildlife.jpg",
    imageAlt: "Indian bison at Periyar National Park in Thekkady",
    destinationSlug: "thekkady",
    destinationLabel: "Thekkady",
    icon: "binoculars",
  },
  {
    slug: "waterfalls-and-monsoon",
    title: "Waterfalls & monsoon",
    description:
      "Kerala's waterfalls are at their most dramatic after the rains — from Athirappilly's wide curtain to Soochipara's three tiers.",
    image: "/images/athirappilly-falls.jpg",
    imageAlt: "Water cascading over the rocks at Athirappilly Falls",
    destinationSlug: "athirappilly",
    destinationLabel: "Athirappilly",
    icon: "droplets",
  },
  {
    slug: "beach-sunsets",
    title: "Beach sunsets",
    description:
      "Cliff-top cafés at Varkala, lighthouse views at Kovalam and the quiet sands of Kappad — Kerala's coast is best at golden hour.",
    image: "/images/varkala-beach.jpg",
    imageAlt: "Sunset over Varkala Beach in Kerala",
    destinationSlug: "varkala",
    destinationLabel: "Varkala",
    icon: "sunset",
  },
  {
    slug: "malabar-food-trail",
    title: "The Malabar food trail",
    description:
      "Biryani, pathiri, halwa and banana chips — eat your way through Kozhikode's Mappila kitchens and old-school tea shops.",
    image: "/images/kozhikode-food.jpg",
    imageAlt: "Malabar biryani, a signature dish of Kozhikode",
    destinationSlug: "kozhikode-food",
    destinationLabel: "Kozhikode",
    icon: "utensils",
  },
  {
    slug: "theyyam-and-kathakali",
    title: "Theyyam, Kathakali & kalari",
    description:
      "Kerala's ritual arts are extraordinary: Theyyam's painted performers, Kathakali's expressive eyes and kalaripayattu's ancient combat.",
    image: "/images/theyyam.jpg",
    imageAlt: "Theyyam performer in traditional costume and paint, Kerala",
    destinationSlug: "thekkady",
    destinationLabel: "North & central Kerala",
    icon: "sparkles",
  },
  {
    slug: "ayurveda-and-wellness",
    title: "Ayurveda & slow wellness",
    description:
      "Reset with authentic ayurvedic treatments, herbal gardens and yoga in the backwater belt — guided by qualified practitioners.",
    image: "/images/ayurveda.jpg",
    imageAlt: "Ayurvedic resort surrounded by greenery in Kerala",
    destinationSlug: "kumarakom",
    destinationLabel: "Kumarakom",
    icon: "flower",
  },
];
