export type GalleryCategory = "All" | "Hills" | "Backwaters" | "Beaches" | "Wildlife" | "Culture" | "Food";

export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  location: string;
  category: Exclude<GalleryCategory, "All">;
  span?: "tall" | "wide";
};

export const galleryCategories: GalleryCategory[] = [
  "All",
  "Hills",
  "Backwaters",
  "Beaches",
  "Wildlife",
  "Culture",
  "Food",
];

export const gallery: GalleryItem[] = [
  {
    src: "/images/hero-kerala.jpg",
    alt: "Panoramic view of tea plantations in Munnar",
    caption: "Tea country, as far as the eye can see",
    location: "Munnar",
    category: "Hills",
    span: "wide",
  },
  {
    src: "/images/alleppey.jpg",
    alt: "Houseboat cruising the Alappuzha backwaters",
    caption: "Slow mornings on the backwaters",
    location: "Alappuzha",
    category: "Backwaters",
    span: "tall",
  },
  {
    src: "/images/theyyam.jpg",
    alt: "Theyyam performer in traditional red costume",
    caption: "Theyyam — ritual, colour and devotion",
    location: "North Kerala",
    category: "Culture",
    span: "tall",
  },
  {
    src: "/images/varkala-beach.jpg",
    alt: "Sunset over Varkala beach and cliffs",
    caption: "Golden hour on the cliff",
    location: "Varkala",
    category: "Beaches",
  },
  {
    src: "/images/chembra-peak.jpg",
    alt: "Heart-shaped lake on Chembra Peak",
    caption: "The heart of Wayanad",
    location: "Chembra Peak",
    category: "Hills",
  },
  {
    src: "/images/gavi-elephants.jpg",
    alt: "Wild elephants in the Gavi forest, Kerala",
    caption: "Wild neighbours in Gavi",
    location: "Gavi",
    category: "Wildlife",
    span: "wide",
  },
  {
    src: "/images/sadya.jpg",
    alt: "Traditional Kerala sadya served on a banana leaf",
    caption: "A sadya fit for a celebration",
    location: "Kerala",
    category: "Food",
  },
  {
    src: "/images/fort-kochi-sunset.jpg",
    alt: "Sunset at Fort Kochi beach",
    caption: "Kochi, winding down",
    location: "Fort Kochi",
    category: "Beaches",
  },
  {
    src: "/images/kathakali.jpg",
    alt: "Kathakali performer with elaborate makeup",
    caption: "The eyes do the talking",
    location: "Kerala",
    category: "Culture",
  },
  {
    src: "/images/thekkady.jpg",
    alt: "Periyar Lake in Thekkady",
    caption: "Into tiger country",
    location: "Periyar",
    category: "Wildlife",
  },
  {
    src: "/images/athirappilly.jpg",
    alt: "Athirappilly Falls in full flow",
    caption: "The Niagara of India",
    location: "Athirappilly",
    category: "Hills",
    span: "tall",
  },
  {
    src: "/images/kumarakom.jpg",
    alt: "Vembanad Lake at Kumarakom",
    caption: "Lake life, Kumarakom",
    location: "Kumarakom",
    category: "Backwaters",
  },
  {
    src: "/images/kozhikode-halwa.jpg",
    alt: "Traditional Kozhikode halwa",
    caption: "A sweet Malabar tradition",
    location: "Kozhikode",
    category: "Food",
  },
  {
    src: "/images/munnar.jpg",
    alt: "Misty hills around Munnar",
    caption: "Mist rolling over the tea hills",
    location: "Munnar",
    category: "Hills",
  },
  {
    src: "/images/varkala.jpg",
    alt: "Varkala cliff above the Arabian Sea",
    caption: "Cliffs, cafés and the Arabian Sea",
    location: "Varkala",
    category: "Beaches",
    span: "wide",
  },
  {
    src: "/images/kovalam.jpg",
    alt: "Kovalam beach and lighthouse",
    caption: "Kovalam's classic crescent",
    location: "Kovalam",
    category: "Beaches",
  },
  {
    src: "/images/tea-picker.jpg",
    alt: "Tea picker in the Munnar tea gardens",
    caption: "The hands behind every cup",
    location: "Munnar",
    category: "Hills",
  },
  {
    src: "/images/thrissur-pooram.jpg",
    alt: "Caparisoned elephants at Thrissur Pooram",
    caption: "Festival nights in Kerala",
    location: "Thrissur",
    category: "Culture",
  },
];
