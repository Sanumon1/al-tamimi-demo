export type Testimonial = {
  name: string;
  city: string;
  trip: string;
  rating: number;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Aisha & Faisal",
    city: "Dubai",
    trip: "Kerala Honeymoon · 5 days",
    rating: 5,
    quote:
      "From the first WhatsApp message to the final airport drop, everything was handled. The houseboat night was the highlight of our honeymoon, and the little room decorations were such a thoughtful touch.",
  },
  {
    name: "Raghav Menon",
    city: "Kochi",
    trip: "Munnar Family Holiday · 3 days",
    rating: 5,
    quote:
      "We travelled with two young kids and my parents. The team planned shorter drives and kept the itinerary flexible when it rained. That kind of local knowledge makes all the difference.",
  },
  {
    name: "Shabna P.",
    city: "Mukkom",
    trip: "Wayanad Weekend · 2 days",
    rating: 5,
    quote:
      "Booked a last-minute weekend trip and got a lovely plantation stay. The driver knew every viewpoint and stopped wherever we asked. Great value and no hidden charges.",
  },
  {
    name: "Arun & Meera",
    city: "Bengaluru",
    trip: "Complete Kerala Tour · 8 days",
    rating: 5,
    quote:
      "Eight days, four places and not one stressful moment. The route was well paced, the hotels were exactly as shown, and the WhatsApp support replied within minutes every time.",
  },
  {
    name: "Jennifer Thomas",
    city: "London",
    trip: "Fort Kochi & Alleppey · 4 days",
    rating: 5,
    quote:
      "We wanted heritage, food and the backwaters without a rigid group tour. Al Tamimi built exactly that. The Fort Kochi walk and the overnight houseboat were unforgettable.",
  },
  {
    name: "Vishnu Prasad",
    city: "Thrissur",
    trip: "Gavi Nature Trip · 3 days",
    rating: 5,
    quote:
      "Gavi was beautifully organised — permits, safari, forest stay, all sorted. It felt remote and authentic, not like a tourist package. Would book with them again for Thekkady.",
  },
];
