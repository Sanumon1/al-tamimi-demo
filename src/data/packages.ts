export type PackageCategory =
  | "Family"
  | "Honeymoon"
  | "Nature"
  | "Group"
  | "Heritage"
  | "Complete";

export type TourPackage = {
  slug: string;
  title: string;
  duration: string;
  days: number;
  nights: number;
  category: PackageCategory;
  durationBucket: "short" | "medium" | "long" | "flexible";
  image: string;
  imageAlt: string;
  tagline: string;
  summary: string;
  description: string[];
  destinations: string[];
  attractions: string[];
  itinerary: { day: string; title: string; details: string }[];
  inclusions: string[];
  exclusions: string[];
  bestFor: string;
  badge?: string;
  featured?: boolean;
};

export const packageCategories: PackageCategory[] = [
  "Family",
  "Honeymoon",
  "Nature",
  "Group",
  "Heritage",
  "Complete",
];

export const durationFilters = [
  { id: "all", label: "Any duration" },
  { id: "short", label: "1–2 nights" },
  { id: "medium", label: "3 nights" },
  { id: "long", label: "4+ nights" },
  { id: "flexible", label: "Flexible" },
] as const;

export const packages: TourPackage[] = [
  {
    slug: "wayanad-weekend-escape",
    title: "Wayanad Weekend Escape",
    duration: "2 Days / 1 Night",
    days: 2,
    nights: 1,
    category: "Nature",
    durationBucket: "short",
    image: "/images/wayanad.jpg",
    imageAlt: "Green hills and winding roads of Wayanad, Kerala",
    tagline: "A quick green reset",
    summary:
      "A compact weekend of waterfalls, lake boating and hill views — the easiest Wayanad break from Kozhikode.",
    description: [
      "Perfect for a spontaneous weekend or a short break from work, this itinerary covers Wayanad's essential experiences without rushing. You will drive up the Thamarassery ghat, settle into a plantation stay, and spend the day around Pookode Lake, Soochipara Falls and a viewpoint or two.",
      "We keep the pace relaxed and the drives short, with time for a proper Kerala lunch and an evening around the bonfire. Ideal for couples, small families and first-time visitors to Wayanad.",
    ],
    destinations: ["Wayanad", "Pookode Lake", "Soochipara Waterfalls"],
    attractions: ["Thamarassery churam", "Pookode Lake", "Soochipara Waterfalls", "Vythiri viewpoints"],
    itinerary: [
      {
        day: "Day 1",
        title: "Mukkom → Wayanad · Lake and waterfalls",
        details:
          "Morning pickup from Mukkom or Kozhikode. Drive up the Thamarassery ghat, check in at a Vythiri plantation stay, then visit Pookode Lake for a boat ride and Soochipara Falls. Evening at leisure with a bonfire and dinner.",
      },
      {
        day: "Day 2",
        title: "Viewpoints and the drive home",
        details:
          "Breakfast, a short plantation walk and a scenic viewpoint stop, then drive back via Kalpetta. Optional stop at a coffee and spice shop before returning to Mukkom by evening.",
      },
    ],
    inclusions: [
      "1 night in a plantation homestay or 3-star property",
      "Breakfast and dinner",
      "Private air-conditioned car with driver",
      "All tolls, parking and driver allowance",
      "Sightseeing as per itinerary",
      "24×7 trip support on WhatsApp",
    ],
    exclusions: ["Entry tickets and boating charges", "Lunch and personal expenses", "Any activity not listed in the itinerary"],
    bestFor: "Couples, small families and weekend travellers",
    badge: "Weekend favourite",
    featured: true,
  },
  {
    slug: "munnar-tea-trails",
    title: "Munnar Tea Trails",
    duration: "3 Days / 2 Nights",
    days: 3,
    nights: 2,
    category: "Family",
    durationBucket: "medium",
    image: "/images/munnar-road.jpg",
    imageAlt: "The road through tea plantations in Munnar, Kerala",
    tagline: "Mist, tea and mountain views",
    summary:
      "Three unhurried days in Kerala's tea country, with Eravikulam, Mattupetty and Top Station.",
    description: [
      "Munnar rewards a slower pace. This three-day itinerary gives you time to see the classic viewpoints, walk through a tea estate and still leave space for a café afternoon when the mist rolls in.",
      "We use a comfortable stay in Munnar town or Chinnakanal and a private car throughout, so you can adjust each day around the weather — which matters a lot in the high ranges.",
    ],
    destinations: ["Munnar", "Eravikulam National Park", "Mattupetty Dam", "Top Station"],
    attractions: ["Tea plantations", "Eravikulam National Park", "Mattupetty Dam", "Echo Point", "Top Station"],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrive in Munnar · Tea country",
        details:
          "Drive from Mukkom via Thrissur and Muvattupuzha, arriving in Munnar by afternoon. Visit a tea plantation and the Tea Museum, then check in and take an easy evening walk.",
      },
      {
        day: "Day 2",
        title: "Eravikulam, Mattupetty and Echo Point",
        details:
          "Early start for Eravikulam National Park to see the Nilgiri tahr. After lunch, continue to Mattupetty Dam, Echo Point and Kundala Lake. Return to Munnar for the evening.",
      },
      {
        day: "Day 3",
        title: "Top Station and homeward",
        details:
          "Optional sunrise drive to Top Station for valley views, then breakfast and check-out. Drive back to Mukkom with a lunch stop en route.",
      },
    ],
    inclusions: [
      "2 nights in a 3-star hotel or boutique homestay",
      "Breakfast and dinner",
      "Private air-conditioned car with driver",
      "Tolls, parking and driver allowance",
      "Sightseeing as per itinerary",
      "24×7 trip support on WhatsApp",
    ],
    exclusions: ["Entry fees and boating charges", "Lunch", "Optional jeep or guide charges", "Personal expenses"],
    bestFor: "Families, couples and first-time visitors to Munnar",
    badge: "Best seller",
    featured: true,
  },
  {
    slug: "munnar-thekkady-explorer",
    title: "Munnar & Thekkady Explorer",
    duration: "4 Days / 3 Nights",
    days: 4,
    nights: 3,
    category: "Nature",
    durationBucket: "medium",
    image: "/images/tea-plantations.jpg",
    imageAlt: "Tea pickers in the Munnar plantations with Thekkady's forests beyond",
    tagline: "Tea hills to tiger country",
    summary:
      "Combine Munnar's tea gardens with Periyar's forests, lake safari and spice plantations.",
    description: [
      "This is the classic central Kerala nature loop: cool tea country in Munnar, then the wilder high ranges of Thekkady. You get the best of both — mountain viewpoints and a genuine wildlife reserve — in one comfortable four-day drive.",
      "The route between Munnar and Thekkady passes through cardamom hills and small towns, and we build in enough time for a boat safari and a spice garden walk.",
    ],
    destinations: ["Munnar", "Thekkady", "Periyar Lake", "Spice Plantations"],
    attractions: ["Munnar tea estates", "Eravikulam National Park", "Mattupetty", "Periyar Lake safari", "Spice plantations"],
    itinerary: [
      {
        day: "Day 1",
        title: "Mukkom → Munnar",
        details:
          "Full-day drive to Munnar with breaks. Evening at leisure in the hill station; dinner at the hotel.",
      },
      {
        day: "Day 2",
        title: "Munnar sightseeing",
        details:
          "Tea Museum and plantation visit, Eravikulam National Park, Mattupetty Dam and Echo Point. Return for an early dinner.",
      },
      {
        day: "Day 3",
        title: "Munnar → Thekkady",
        details:
          "Scenic drive to Thekkady via Kumily. Afternoon spice plantation tour and a Kathakali or kalaripayattu performance in the evening.",
      },
      {
        day: "Day 4",
        title: "Periyar safari and return",
        details:
          "Early morning boat safari on Periyar Lake, then breakfast and check-out. Drive back to Mukkom, arriving by evening.",
      },
    ],
    inclusions: [
      "3 nights in 3-star hotels or equivalent homestays",
      "Breakfast and dinner",
      "Private air-conditioned car with driver",
      "Tolls, parking and driver allowance",
      "Sightseeing as per itinerary",
      "24×7 trip support on WhatsApp",
    ],
    exclusions: ["Periyar boat safari tickets", "Entry fees", "Lunch", "Cultural show tickets", "Personal expenses"],
    bestFor: "Nature lovers, couples and families with older children",
    featured: true,
  },
  {
    slug: "wayanad-family-holiday",
    title: "Wayanad Family Holiday",
    duration: "3 Days / 2 Nights",
    days: 3,
    nights: 2,
    category: "Family",
    durationBucket: "medium",
    image: "/images/chembra-peak.jpg",
    imageAlt: "Heart-shaped lake on Chembra Peak in Wayanad",
    tagline: "Easy adventure for all ages",
    summary:
      "A gentle Wayanad itinerary designed for families — shorter drives, kid-friendly stops and a relaxed pace.",
    description: [
      "Travelling with children or grandparents changes the rhythm of a trip. This Wayanad plan keeps drives under two hours, includes plenty of breaks, and mixes easy sightseeing with activities everyone can enjoy.",
      "Expect lake boating, a waterfall visit, a plantation walk and a little time for shopping. We can adjust the itinerary for young children, seniors or anyone who prefers to skip the steep climbs.",
    ],
    destinations: ["Wayanad", "Pookode Lake", "Banasura Sagar Dam", "Edakkal Caves"],
    attractions: ["Pookode Lake", "Banasura Sagar Dam", "Edakkal Caves", "Soochipara Falls", "Plantation walk"],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrive and settle in",
        details:
          "Pickup from Mukkom or Kozhikode and a comfortable drive to Vythiri. Check in, then an easy afternoon at Pookode Lake with boating and the children's park.",
      },
      {
        day: "Day 2",
        title: "Banasura and Wayanad highlights",
        details:
          "Morning at Banasura Sagar Dam with a boat ride, followed by lunch. In the afternoon, visit Soochipara Falls or Edakkal Caves depending on fitness levels; evening bonfire at the stay.",
      },
      {
        day: "Day 3",
        title: "Plantation morning and return",
        details:
          "Breakfast, a short guided plantation walk, and a stop for coffee and spices before the drive back to Mukkom.",
      },
    ],
    inclusions: [
      "2 nights in a family-friendly resort or homestay",
      "Breakfast and dinner",
      "Private air-conditioned car with driver",
      "Child seat on request",
      "Tolls, parking and driver allowance",
      "24×7 trip support on WhatsApp",
    ],
    exclusions: ["Entry fees and boating", "Lunch", "Chembra trek permit", "Personal expenses"],
    bestFor: "Families with children or senior travellers",
    badge: "Family friendly",
    featured: true,
  },
  {
    slug: "fort-kochi-alleppey",
    title: "Fort Kochi & Alleppey Tour",
    duration: "4 Days / 3 Nights",
    days: 4,
    nights: 3,
    category: "Heritage",
    durationBucket: "medium",
    image: "/images/alleppey.jpg",
    imageAlt: "Houseboat on the Alappuzha backwaters near Fort Kochi",
    tagline: "Heritage lanes and backwater nights",
    summary:
      "Colonial Kochi, Chinese fishing nets, spice markets and an overnight houseboat in Alleppey.",
    description: [
      "This itinerary pairs the walkable heritage of Fort Kochi with the slow waterworld of Alappuzha. You will spend a day on foot among churches, galleries and spice warehouses, then board a houseboat for a night on the backwaters.",
      "It is a good introduction to Kerala for first-time visitors, and works well for couples and families who want culture and comfort in equal measure.",
    ],
    destinations: ["Fort Kochi", "Mattancherry", "Alleppey"],
    attractions: ["Chinese fishing nets", "Santa Cruz Basilica", "Mattancherry Palace", "Jew Town", "Alappuzha houseboat"],
    itinerary: [
      {
        day: "Day 1",
        title: "Mukkom → Fort Kochi",
        details:
          "Drive to Kochi and check in at a heritage hotel. Evening walk along the waterfront to see the Chinese fishing nets at sunset.",
      },
      {
        day: "Day 2",
        title: "Fort Kochi and Mattancherry",
        details:
          "Guided heritage walk covering Santa Cruz Basilica, St Francis Church and the Dutch Cemetery. Afternoon in Mattancherry for the palace, Jew Town and spice markets.",
      },
      {
        day: "Day 3",
        title: "Kochi → Alleppey houseboat",
        details:
          "Drive to Alappuzha and board a private houseboat by noon. Cruise through canals and paddy fields, with meals prepared on board and an overnight stay on the water.",
      },
      {
        day: "Day 4",
        title: "Backwaters and return",
        details:
          "Morning cruise and breakfast on the houseboat, then disembark and drive back to Mukkom.",
      },
    ],
    inclusions: [
      "2 nights in a Kochi heritage hotel or 3-star property",
      "1 night on a private houseboat with all meals",
      "Breakfast and dinner on land days",
      "Private air-conditioned car with driver",
      "Tolls, parking and driver allowance",
      "24×7 trip support on WhatsApp",
    ],
    exclusions: ["Monument entry fees", "Lunch on land days", "Guide charges", "Personal expenses"],
    bestFor: "Couples, culture lovers and first-time Kerala visitors",
    featured: true,
  },
  {
    slug: "gavi-forest-escape",
    title: "Gavi Nature Trip",
    duration: "3 Days / 2 Nights",
    days: 3,
    nights: 2,
    category: "Nature",
    durationBucket: "medium",
    image: "/images/gavi.jpg",
    imageAlt: "Forest and lake at Gavi eco-tourism in Kerala",
    tagline: "Off-grid forest days",
    summary:
      "A small-group escape to Gavi's forests, with jeep safaris, lake walks and plantation stays.",
    description: [
      "Gavi is for travellers who want fewer crowds and more forest. The eco-tourism project limits visitor numbers, so days feel quiet and guided safaris are intimate.",
      "Expect early mornings, jeep tracks, bird calls and simple, comfortable forest accommodation. Mobile signal is patchy — which is part of the appeal.",
    ],
    destinations: ["Gavi", "Periyar Tiger Reserve"],
    attractions: ["Gavi Lake", "Guided jeep safari", "Cardamom plantations", "Birdwatching", "Forest camp"],
    itinerary: [
      {
        day: "Day 1",
        title: "Mukkom → Gavi",
        details:
          "Long scenic drive via Kottayam and Vandiperiyar. Check in at the forest eco-lodge, evening walk and campfire dinner.",
      },
      {
        day: "Day 2",
        title: "Gavi safari day",
        details:
          "Morning jeep safari through the reserve, a walk to Gavi Lake and a guided plantation visit. Afternoon birdwatching and leisure.",
      },
      {
        day: "Day 3",
        title: "Forest morning and return",
        details:
          "Early nature walk, breakfast and check-out. Drive back to Mukkom with stops along the way.",
      },
    ],
    inclusions: [
      "2 nights in forest eco-accommodation",
      "All meals during the stay",
      "Jeep safari and guided activities",
      "Forest permits",
      "Private car with driver",
      "24×7 trip support on WhatsApp",
    ],
    exclusions: ["Personal expenses", "Camera charges", "Any additional safari booked on site"],
    bestFor: "Nature lovers, photographers and small groups",
    badge: "Small group",
  },
  {
    slug: "complete-kerala-tour",
    title: "Complete Kerala Tour",
    duration: "8 Days / 7 Nights",
    days: 8,
    nights: 7,
    category: "Complete",
    durationBucket: "long",
    image: "/images/backwaters.jpg",
    imageAlt: "Houseboats on the Kerala backwaters at sunset",
    tagline: "The full Kerala story",
    summary:
      "Hills, wildlife, heritage and backwaters in one week — our most complete Kerala itinerary.",
    description: [
      "If you are visiting Kerala from another state or country, this is the itinerary that covers the essentials without feeling rushed. Start in Munnar's tea country, move to Thekkady's forests, explore Fort Kochi, and finish on an Alappuzha houseboat.",
      "We handle the long drives, hotel changes and permits so you can focus on the trip. The route can be reversed or adjusted for your arrival city.",
    ],
    destinations: ["Munnar", "Thekkady", "Fort Kochi", "Alleppey", "Kovalam"],
    attractions: ["Munnar tea estates", "Periyar safari", "Fort Kochi heritage", "Alappuzha houseboat", "Kovalam beach"],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival and Munnar",
        details: "Pickup from Kochi or Kozhikode and drive to Munnar. Evening at leisure.",
      },
      {
        day: "Day 2",
        title: "Munnar sightseeing",
        details: "Eravikulam, tea plantations, Mattupetty and Echo Point.",
      },
      {
        day: "Day 3",
        title: "Munnar → Thekkady",
        details: "Drive through the cardamom hills, spice plantation tour and a cultural show.",
      },
      {
        day: "Day 4",
        title: "Periyar and Kochi",
        details: "Morning lake safari, then drive to Fort Kochi for a two-night stay.",
      },
      {
        day: "Day 5",
        title: "Fort Kochi heritage day",
        details: "Chinese fishing nets, basilica, palace, Jew Town and a harbour ferry.",
      },
      {
        day: "Day 6",
        title: "Kochi → Alleppey houseboat",
        details: "Board a private houseboat for an overnight cruise through the backwaters.",
      },
      {
        day: "Day 7",
        title: "Alleppey → Kovalam",
        details: "Disembark and drive south to Kovalam. Sunset at Lighthouse Beach.",
      },
      {
        day: "Day 8",
        title: "Kovalam and departure",
        details: "Morning at leisure, then transfer to Trivandrum airport or railway station.",
      },
    ],
    inclusions: [
      "7 nights in 3-star hotels, homestays and a houseboat",
      "Breakfast daily and dinner on most nights",
      "Private air-conditioned car with driver",
      "All tolls, parking and interstate permits",
      "Airport or railway pickup and drop",
      "24×7 trip support on WhatsApp",
    ],
    exclusions: ["Flights and train tickets", "Entry fees and safari tickets", "Lunch", "Travel insurance", "Personal expenses"],
    bestFor: "First-time visitors and families wanting a complete Kerala trip",
    badge: "Signature tour",
    featured: true,
  },
  {
    slug: "custom-family-holiday",
    title: "Customized Family Packages",
    duration: "Flexible — 2 to 7 days",
    days: 0,
    nights: 0,
    category: "Family",
    durationBucket: "flexible",
    image: "/images/kumarakom.jpg",
    imageAlt: "Calm backwaters and palm trees at Kumarakom, Kerala",
    tagline: "Built around your family",
    summary:
      "Tell us who is travelling, what they love and how far you want to drive — we will design the rest.",
    description: [
      "Every family travels differently. Some want a houseboat and a beach; others want tea hills, wildlife and short drives. This is a fully customized package built around your dates, budget, pace and the ages of everyone travelling.",
      "Share your preferences on WhatsApp and we will send a suggested route, hotel options and a clear quote. No fixed departures, no one-size-fits-all itinerary.",
    ],
    destinations: ["Your choice across Kerala"],
    attractions: ["Backwaters", "Hill stations", "Beaches", "Wildlife", "Heritage", "Ayurveda"],
    itinerary: [
      {
        day: "Step 1",
        title: "Share your travel brief",
        details: "Dates, number of travellers, ages, interests, budget range and starting city.",
      },
      {
        day: "Step 2",
        title: "Get a tailored plan",
        details: "We suggest a route, hotels and activities, with a transparent quote and no obligation.",
      },
      {
        day: "Step 3",
        title: "Refine and confirm",
        details: "Adjust the pace, add experiences and confirm once everything feels right.",
      },
    ],
    inclusions: [
      "Personal trip designer",
      "Handpicked hotel and homestay options",
      "Private car and driver",
      "Flexible itinerary and pace",
      "Family-friendly meal planning",
      "24×7 trip support on WhatsApp",
    ],
    exclusions: ["Costs depend on your final itinerary and hotel selection"],
    bestFor: "Families, multi-generational groups and special occasions",
  },
  {
    slug: "kerala-honeymoon",
    title: "Kerala Honeymoon Package",
    duration: "5 Days / 4 Nights",
    days: 5,
    nights: 4,
    category: "Honeymoon",
    durationBucket: "long",
    image: "/images/couple.jpg",
    imageAlt: "Couple enjoying the Kerala backwaters",
    tagline: "Just the two of you",
    summary:
      "Munnar mist, a private houseboat and quiet beach time — a romantic first trip to Kerala.",
    description: [
      "Kerala is made for slow travel together: tea hills in the morning, a private houseboat at sunset, and a beach where the only plan is dinner. This honeymoon itinerary balances privacy with a few memorable experiences.",
      "We arrange romantic room setups, candlelit dinners and flexible mornings, with a private car so you never have to share your journey with a group.",
    ],
    destinations: ["Munnar", "Alleppey", "Kovalam"],
    attractions: ["Munnar tea gardens", "Private houseboat", "Kovalam beach", "Candlelit dinner", "Ayurvedic couple massage"],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrive in Munnar",
        details: "Private transfer, flower-decorated room and a relaxed evening in the hills.",
      },
      {
        day: "Day 2",
        title: "Munnar for two",
        details: "Tea estate walk, viewpoints and a private candlelit dinner.",
      },
      {
        day: "Day 3",
        title: "Munnar → Alleppey",
        details: "Drive to Alappuzha and board a private houseboat with a sunset cruise and dinner on board.",
      },
      {
        day: "Day 4",
        title: "Backwaters → Kovalam",
        details: "Morning on the water, then drive to Kovalam. Sunset at the lighthouse beach.",
      },
      {
        day: "Day 5",
        title: "Beach morning and departure",
        details: "Late breakfast, couples' ayurvedic massage optional, then transfer to Trivandrum.",
      },
    ],
    inclusions: [
      "4 nights in romantic boutique stays and a private houseboat",
      "Breakfast daily and selected dinners",
      "Flower decoration and honeymoon room setup",
      "Private air-conditioned car with driver",
      "Airport or railway transfers",
      "24×7 trip support on WhatsApp",
    ],
    exclusions: ["Flights and trains", "Entry fees", "Lunch", "Spa treatments unless specified", "Personal expenses"],
    bestFor: "Honeymooners and couples celebrating an anniversary",
    badge: "Couples",
    featured: true,
  },
  {
    slug: "friends-group-trip",
    title: "Friends & Group Trips",
    duration: "3 Days / 2 Nights",
    days: 3,
    nights: 2,
    category: "Group",
    durationBucket: "medium",
    image: "/images/vagamon.jpg",
    imageAlt: "Meadows and hills at Vagamon, ideal for group trips",
    tagline: "Good people, better roads",
    summary:
      "Private group departures with adventure, bonfires and flexible room sharing — built for friends and offices.",
    description: [
      "Group trips work best when the logistics are handled and the vibe is left alone. We arrange the vehicle, stays, activities and permits, then give you space to enjoy the trip.",
      "Choose from hill escapes, backwater cruises or beach weekends. We can also build in trekking, kayaking, paragliding or a food trail depending on the group.",
    ],
    destinations: ["Vagamon", "Wayanad", "Alleppey"],
    attractions: ["Vagamon meadows", "Paragliding", "Bonfire night", "Backwater cruise", "Plantation stay"],
    itinerary: [
      {
        day: "Day 1",
        title: "Depart and unwind",
        details: "Group pickup, drive to the destination, check in and an evening bonfire with dinner.",
      },
      {
        day: "Day 2",
        title: "Adventure day",
        details: "Morning activity — trek, paraglide or kayak — followed by sightseeing and a group dinner.",
      },
      {
        day: "Day 3",
        title: "Slow morning and return",
        details: "Breakfast, a short walk or photo stop, then the drive home.",
      },
    ],
    inclusions: [
      "2 nights in a group-friendly stay",
      "Breakfast and dinner",
      "Private vehicle sized for your group",
      "Tolls, parking and driver allowance",
      "One group activity",
      "24×7 trip support on WhatsApp",
    ],
    exclusions: ["Adventure activity charges not listed", "Lunch", "Entry fees", "Personal expenses"],
    bestFor: "Friends, colleagues and college groups",
  },
];

export const featuredPackages = packages.filter((p) => p.featured);

export function getPackage(slug: string) {
  return packages.find((p) => p.slug === slug);
}
