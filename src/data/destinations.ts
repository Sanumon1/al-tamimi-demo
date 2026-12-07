export type RegionId =
  | "wayanad"
  | "kozhikode"
  | "kochi"
  | "munnar"
  | "thekkady"
  | "gavi"
  | "kerala";

export type Destination = {
  slug: string;
  name: string;
  region: RegionId;
  district: string;
  image: string;
  imageAlt: string;
  tagline: string;
  summary: string;
  description: string[];
  highlights: string[];
  thingsToDo: string[];
  bestTime: string;
  idealDuration: string;
  nearestAirport: string;
  nearestRailway: string;
  fromMukkom: string;
  tips: string[];
  featured?: boolean;
};

export const regions: { id: RegionId; label: string; blurb: string }[] = [
  { id: "wayanad", label: "Wayanad", blurb: "Misty hills, tribal heritage and wild rainforests" },
  { id: "kozhikode", label: "Kozhikode", blurb: "Malabar flavours, quiet beaches and centuries of trade" },
  { id: "kochi", label: "Kochi", blurb: "Colonial lanes, art cafés and the famous fishing nets" },
  { id: "munnar", label: "Munnar", blurb: "Endless tea gardens and cool mountain air" },
  { id: "thekkady", label: "Thekkady", blurb: "Tiger reserves, spice gardens and lake safaris" },
  { id: "gavi", label: "Gavi", blurb: "Deep-forest eco stays far from the crowds" },
  { id: "kerala", label: "Alleppey & beyond", blurb: "Backwaters, beaches and the green south" },
];

export const destinations: Destination[] = [
  {
    slug: "wayanad",
    name: "Wayanad",
    region: "wayanad",
    district: "Wayanad",
    image: "/images/wayanad.jpg",
    imageAlt: "Green hills and winding roads through the Wayanad highlands in Kerala",
    tagline: "Kerala's green escape",
    summary:
      "A highland district of misty peaks, coffee estates, waterfalls and Adivasi heritage, perfect for a cool weekend from Kozhikode.",
    description: [
      "Wayanad rises from the Malabar plains into a cool, green world of coffee and pepper plantations, forested ridges and ancient caves. Just a short drive up the Thamarassery ghat from Kozhikode, it is the closest true hill retreat for travellers based in north Kerala.",
      "Days here move slowly: a boat ride on Pookode Lake, a swim below Soochipara, a trek to Chembra's heart-shaped lake, and evenings around a bonfire with Wayanad coffee. The district is also home to India's largest earth dam at Banasura Sagar and some of Kerala's oldest rock art at Edakkal.",
    ],
    highlights: [
      "Banasura Sagar Dam and its island-dotted reservoir",
      "Pookode Lake and the Vythiri rainforest belt",
      "Edakkal Caves' 6,000-year-old petroglyphs",
      "Soochipara and Meenmutty waterfalls",
      "Chembra Peak and the Hridaya Saras heart lake",
      "Coffee, pepper and cardamom estate walks",
    ],
    thingsToDo: [
      "Drive the Thamarassery churam with its nine hairpin bends",
      "Boat and kayak on Banasura Sagar reservoir",
      "Take a guided plantation walk and buy fresh coffee",
      "Trek Chembra Peak with forest department permission",
      "Visit a tribal heritage museum in Kalpetta",
    ],
    bestTime: "October to May; June–September for lush monsoon scenery",
    idealDuration: "2–3 days",
    nearestAirport: "Calicut International Airport (CCJ), approx. 100 km",
    nearestRailway: "Kozhikode Railway Station (CLT), approx. 75 km",
    fromMukkom: "Approx. 55 km · 1 hr 30 min via Thamarassery",
    tips: [
      "Carry a light jacket — evenings can dip below 15°C in December and January.",
      "Chembra Peak requires a forest permit and is closed during heavy monsoon.",
      "Book homestays in Vythiri or Kalpetta for easy access to the main sights.",
    ],
    featured: true,
  },
  {
    slug: "banasura-sagar-dam",
    name: "Banasura Sagar Dam",
    region: "wayanad",
    district: "Wayanad",
    image: "/images/banasura-sagar-dam.jpg",
    imageAlt: "Banasura Sagar Dam reservoir surrounded by the hills of Wayanad",
    tagline: "India's largest earth dam",
    summary:
      "A vast reservoir of emerald islands and soft hill silhouettes, with boating, speedboats and sunset viewpoints.",
    description: [
      "Built across the Karamanathodu river at the foot of Banasura Hill, this is the largest earth dam in India and the second largest in Asia. The reservoir spreads out in a maze of grassy islands, ringed by the chembra range.",
      "It is one of Wayanad's easiest big-view experiences: a short walk from the car park, a boat jetty, and long open water framed by hills. Come late afternoon when the light turns golden and the crowds thin out.",
    ],
    highlights: [
      "Wide reservoir views ringed by the Banasura hills",
      "Speedboat, pedal boat and rowboat rides",
      "Sunset photography from the dam viewpoint",
      "Nearby Meenmutty Falls and Vythiri",
    ],
    thingsToDo: [
      "Take a speedboat ride across the reservoir",
      "Walk the dam bund in the early morning",
      "Combine with Pookode Lake and Vythiri",
    ],
    bestTime: "September to May; the reservoir is fullest after the monsoon",
    idealDuration: "Half day",
    nearestAirport: "Calicut International Airport (CCJ), approx. 110 km",
    nearestRailway: "Kozhikode Railway Station (CLT), approx. 85 km",
    fromMukkom: "Approx. 70 km · 2 hr",
    tips: [
      "Boating tickets are sold at the jetty and close by early evening.",
      "The last stretch of road is narrow — avoid large buses if possible.",
    ],
  },
  {
    slug: "pookode-lake",
    name: "Pookode Lake",
    region: "wayanad",
    district: "Wayanad",
    image: "/images/pookode-lake.jpg",
    imageAlt: "Freshwater Pookode Lake with green forest edges in Wayanad",
    tagline: "A freshwater jewel near Vythiri",
    summary:
      "A small, spring-fed lake at 770 m, wrapped in forest and perfect for a gentle family boat ride.",
    description: [
      "Pookode Lake sits in a natural bowl beside the Kozhikode–Vythiri road, surrounded by evergreen forest and tea gardens. The lake is fed by underground springs and is one of the few freshwater lakes in Kerala.",
      "A paved path loops around the water, with pedal boats, a small aquarium and a children's park. It is an easy, unhurried stop that works well for families and couples travelling with limited time.",
    ],
    highlights: [
      "Pedal boating on a quiet forest lake",
      "Freshwater aquarium and children's park",
      "Short lakeside walking trail",
      "Good birdwatching in the early morning",
    ],
    thingsToDo: [
      "Rent a pedal boat for 20–30 minutes",
      "Walk the lakeside path with a camera",
      "Pair with a Vythiri plantation lunch",
    ],
    bestTime: "October to May",
    idealDuration: "1–2 hours",
    nearestAirport: "Calicut International Airport (CCJ), approx. 95 km",
    nearestRailway: "Kozhikode Railway Station (CLT), approx. 70 km",
    fromMukkom: "Approx. 60 km · 1 hr 45 min",
    tips: [
      "Go before 10 AM on weekends to avoid queues at the boating counter.",
      "Do not feed the fish or monkeys around the lake.",
    ],
  },
  {
    slug: "edakkal-caves",
    name: "Edakkal Caves",
    region: "wayanad",
    district: "Wayanad",
    image: "/images/edakkal-caves.jpg",
    imageAlt: "Ancient rock art inside the Edakkal Caves in Wayanad",
    tagline: "6,000 years of rock art",
    summary:
      "Two natural caves on the Ambukuthi hills, home to Neolithic petroglyphs and sweeping views over Wayanad.",
    description: [
      "A steep one-kilometre climb from the Edakkal road brings you to two natural caves formed by a split boulder. Their walls carry some of India's oldest known petroglyphs — human figures, animals and geometric symbols etched thousands of years ago.",
      "The archaeological site is small but extraordinary, and the climb is worth it for the view alone: a wide green canvas of Wayanad's plantations and distant hills. Local guides add context that the signage cannot.",
    ],
    highlights: [
      "Neolithic rock engravings and ancient inscriptions",
      "Panoramic views from the Ambukuthi hills",
      "Short but rewarding uphill trek",
      "Nearby Edakkal heritage village",
    ],
    thingsToDo: [
      "Hire a local guide at the entrance",
      "Climb early to avoid the midday heat",
      "Combine with a coffee estate visit nearby",
    ],
    bestTime: "October to March; avoid wet days as the rock path gets slippery",
    idealDuration: "2–3 hours",
    nearestAirport: "Calicut International Airport (CCJ), approx. 105 km",
    nearestRailway: "Kozhikode Railway Station (CLT), approx. 80 km",
    fromMukkom: "Approx. 75 km · 2 hr 15 min",
    tips: [
      "Wear shoes with grip; the final stretch is steep and uneven.",
      "Carry water and go early — there is little shade on the climb.",
    ],
  },
  {
    slug: "soochipara-waterfalls",
    name: "Soochipara Waterfalls",
    region: "wayanad",
    district: "Wayanad",
    image: "/images/soochipara-waterfalls.jpg",
    imageAlt: "Soochipara Waterfalls cascading over rocks in Wayanad",
    tagline: "Three tiers of falling water",
    summary:
      "Also called Sentinel Rock Falls, this three-tiered waterfall near Meppadi is a favourite monsoon and post-monsoon stop.",
    description: [
      "The Chaliyar river drops in three wide tiers over dark granite at Soochipara, about 15 km from Meppadi. A short forest path leads down to the rocks, where the spray and the sound of water make the humidity disappear.",
      "The surrounding area is a working tea and rubber belt, so the drive itself is scenic. Visiting is straightforward, but the rocks can be slippery and swimming is not always permitted depending on water levels.",
    ],
    highlights: [
      "Three-level waterfall in a forest setting",
      "Short walk through a tea and rubber estate",
      "Natural rock pools (conditions permitting)",
      "Easy access from Meppadi and Vythiri",
    ],
    thingsToDo: [
      "Walk down to the lower viewpoint",
      "Photograph the falls from the rocks (carefully)",
      "Stop at a roadside tea stall for cardamom chai",
    ],
    bestTime: "June to January, when the falls are strong",
    idealDuration: "2 hours",
    nearestAirport: "Calicut International Airport (CCJ), approx. 105 km",
    nearestRailway: "Kozhikode Railway Station (CLT), approx. 80 km",
    fromMukkom: "Approx. 75 km · 2 hr 15 min",
    tips: [
      "Swimming is not allowed in many months — follow local signage.",
      "The path becomes slippery in rain; avoid flip-flops.",
    ],
  },
  {
    slug: "chembra-peak",
    name: "Chembra Peak",
    region: "wayanad",
    district: "Wayanad",
    image: "/images/chembra-peak.jpg",
    imageAlt: "Heart-shaped Hridaya Saras lake on Chembra Peak, Wayanad",
    tagline: "Wayanad's highest summit",
    summary:
      "At 2,100 m, Chembra is the district's highest peak and home to the famous heart-shaped Hridaya Saras lake.",
    description: [
      "Chembra is the signature trek of Wayanad — a 4–5 hour return climb through tea estates and montane forest to a grassy ridge and the heart-shaped lake known as Hridaya Saras. On clear days the view reaches across the Western Ghats.",
      "Access is controlled by the forest department, with a daily permit limit and a mandatory guide. The trail is moderate, but the altitude and exposure make it a real half-day adventure rather than a casual walk.",
    ],
    highlights: [
      "Hridaya Saras heart-shaped lake",
      "2,100 m summit views across the Ghats",
      "Guided trek through tea and shola forest",
      "One of Kerala's most photographed landscapes",
    ],
    thingsToDo: [
      "Book a forest permit and guide in advance",
      "Start early to catch clear mountain views",
      "Carry a reusable water bottle and snacks",
    ],
    bestTime: "October to February; the trek is often closed in monsoon",
    idealDuration: "Half day",
    nearestAirport: "Calicut International Airport (CCJ), approx. 105 km",
    nearestRailway: "Kozhikode Railway Station (CLT), approx. 80 km",
    fromMukkom: "Approx. 70 km · 2 hr",
    tips: [
      "Permits are limited — arrange through a local operator a day ahead.",
      "The lake is sacred to local communities; do not enter the water.",
    ],
  },
  {
    slug: "kozhikode",
    name: "Kozhikode",
    region: "kozhikode",
    district: "Kozhikode",
    image: "/images/kozhikode.jpg",
    imageAlt: "Kozhikode city skyline on the Malabar coast of Kerala",
    tagline: "The city of spice and stories",
    summary:
      "Calicut — the historic Malabar port where Vasco da Gama landed, and a city that takes its food very seriously.",
    description: [
      "Kozhikode, or Calicut, has been a trading port for more than a thousand years. Arab, Chinese, Portuguese and Dutch merchants all passed through, leaving a layered culture that shows up in its architecture, its Mappila cuisine and its easy-going coastal rhythm.",
      "For travellers, Kozhikode is a city of small pleasures: a walk along the beach at sunset, a plate of Malabar biryani, a filter coffee in an old café, and a browse through the sweet shops of SM Street. It is also the natural base for exploring Wayanad and the north Kerala coast.",
    ],
    highlights: [
      "Kozhikode Beach and the old pier",
      "SM Street and Kozhikode halwa shops",
      "Malabar cuisine — biryani, pathiri, seafood",
      "Mananchira Square and the city's colonial lanes",
      "Kappad, Beypore and Thusharagiri day trips",
    ],
    thingsToDo: [
      "Eat a proper Malabar biryani at a local favourite",
      "Shop for halwa, banana chips and spices on SM Street",
      "Watch the sunset from Kozhikode Beach",
      "Visit the Pazhassi Raja Museum and Art Gallery",
    ],
    bestTime: "October to March",
    idealDuration: "1–2 days",
    nearestAirport: "Calicut International Airport (CCJ), approx. 28 km",
    nearestRailway: "Kozhikode Railway Station (CLT)",
    fromMukkom: "Approx. 38 km · 1 hr",
    tips: [
      "Traffic is heavy between 5–8 PM; plan beach visits around it.",
      "The food is the headline here — ask your driver for their favourite local spot.",
    ],
    featured: true,
  },
  {
    slug: "kozhikode-beach",
    name: "Kozhikode Beach",
    region: "kozhikode",
    district: "Kozhikode",
    image: "/images/kozhikode-beach.jpg",
    imageAlt: "Sunset over Kozhikode Beach with the old pier in the distance",
    tagline: "Sunset, seafood and sea breeze",
    summary:
      "The city's everyday beach: a long promenade, old pier remains and some of the best evening snacks in Malabar.",
    description: [
      "Kozhikode Beach is less about swimming and more about the ritual of an evening walk. Families gather along the promenade, fishermen haul nets near the old pier, and snack stalls fill the air with the smell of fried fish and banana fritters.",
      "The beach is central and free to visit, with a lighthouse nearby and the city's historic Mananchira area a short drive away. It is the perfect low-key end to a day of sightseeing.",
    ],
    highlights: [
      "Sunset views and the old pier remains",
      "Evening seafood and snack stalls",
      "Long promenade for walking",
      "Close to the city centre and lighthouse",
    ],
    thingsToDo: [
      "Walk the promenade at golden hour",
      "Try hot banana fritters and local seafood",
      "Visit the nearby lighthouse and Mananchira Square",
    ],
    bestTime: "October to March, evenings year-round",
    idealDuration: "1–2 hours",
    nearestAirport: "Calicut International Airport (CCJ), approx. 30 km",
    nearestRailway: "Kozhikode Railway Station (CLT), approx. 3 km",
    fromMukkom: "Approx. 40 km · 1 hr 10 min",
    tips: [
      "Swimming is not recommended; currents can be strong.",
      "Weekend evenings get busy — go a little before sunset.",
    ],
  },
  {
    slug: "kappad-beach",
    name: "Kappad Beach",
    region: "kozhikode",
    district: "Kozhikode",
    image: "/images/kappad-beach.jpg",
    imageAlt: "Kappad Beach near Kozhikode where Vasco da Gama landed in 1498",
    tagline: "Where Vasco da Gama landed",
    summary:
      "A calm, historic beach 16 km north of Kozhikode, marked by a stone monument to the 1498 Portuguese landing.",
    description: [
      "Kappad is a wide, quiet beach with a rocky headland and a small monument commemorating Vasco da Gama's arrival in 1498. It is one of the most historically significant stretches of coast in India, yet it remains pleasantly low-key.",
      "The beach is good for a slow walk, a sunset and fresh seafood at the small shacks. Combine it with a trip to the nearby Kappad backwaters or the Beypore shipyard for a full coastal day.",
    ],
    highlights: [
      "Vasco da Gama landing monument",
      "Wide, relatively quiet beach",
      "Rocky headland and sunset views",
      "Fresh seafood shacks",
    ],
    thingsToDo: [
      "See the 1498 landing monument",
      "Walk the beach and headland at sunset",
      "Eat fresh fish at a local shack",
      "Combine with Beypore and Kozhikode city",
    ],
    bestTime: "October to March",
    idealDuration: "2–3 hours",
    nearestAirport: "Calicut International Airport (CCJ), approx. 45 km",
    nearestRailway: "Kozhikode Railway Station (CLT), approx. 20 km",
    fromMukkom: "Approx. 55 km · 1 hr 30 min",
    tips: [
      "The sea can be rough; wade only near the shore.",
      "Bring cash — smaller shacks may not accept cards.",
    ],
  },
  {
    slug: "beypore",
    name: "Beypore",
    region: "kozhikode",
    district: "Kozhikode",
    image: "/images/beypore.jpg",
    imageAlt: "Traditional Beypore port and stone pier near Kozhikode",
    tagline: "The ancient port of wooden ships",
    summary:
      "A historic harbour town known for hand-built uru sailing ships, a stone pier and the mouth of the Chaliyar river.",
    description: [
      "Beypore has been a port for at least 2,000 years. Its shipwrights still build uru — large wooden dhows — by hand, using techniques passed down through generations and timber brought from the forests of Kerala and beyond.",
      "The town moves at a different pace from Kozhikode. Walk out along the stone pier, watch the fishing boats, and see the shipbuilding yards where a single vessel can take years to complete.",
    ],
    highlights: [
      "Traditional uru shipbuilding yards",
      "Beypore stone pier and fishing harbour",
      "Chaliyar river mouth",
      "Marina and waterfront development",
    ],
    thingsToDo: [
      "Visit a wooden shipbuilding yard (with permission)",
      "Walk the stone pier in the evening",
      "Photograph the fishing fleet at the harbour",
    ],
    bestTime: "October to March",
    idealDuration: "2–3 hours",
    nearestAirport: "Calicut International Airport (CCJ), approx. 35 km",
    nearestRailway: "Kozhikode Railway Station (CLT), approx. 12 km",
    fromMukkom: "Approx. 50 km · 1 hr 20 min",
    tips: [
      "Ask before photographing workers in the shipyards.",
      "Pair with a seafood lunch in Kozhikode city.",
    ],
  },
  {
    slug: "thusharagiri-waterfalls",
    name: "Thusharagiri Waterfalls",
    region: "kozhikode",
    district: "Kozhikode",
    image: "/images/thusharagiri-waterfalls.jpg",
    imageAlt: "Thusharagiri Waterfalls surrounded by forest near Kozhikode",
    tagline: "The misty falls of the Western Ghats",
    summary:
      "A triple waterfall near Kodencheri where the Chalippuzha river tumbles out of the forest — a favourite trekking base.",
    description: [
      "Thusharagiri means 'snow-capped mountain' in Malayalam, and the name fits on a misty morning. The Chalippuzha river splits into three falls here — Erattumukku, Mazhavil Chattom and Thumbithullum Para — surrounded by rubber, pepper and areca plantations.",
      "It is a popular day trip from Kozhikode and a gateway to trekking routes in the Western Ghats. The lower falls are easy to reach; the upper ones need a short, steep walk and are best attempted with a guide.",
    ],
    highlights: [
      "Three connected waterfalls",
      "Rainforest trekking trails",
      "Plantation drives through Kodencheri",
      "Picnic spots by the river",
    ],
    thingsToDo: [
      "Walk to the lower and middle falls",
      "Take a guided forest trek (seasonal)",
      "Stop for a plantation lunch en route",
    ],
    bestTime: "June to February, after the monsoon",
    idealDuration: "Half day",
    nearestAirport: "Calicut International Airport (CCJ), approx. 60 km",
    nearestRailway: "Kozhikode Railway Station (CLT), approx. 50 km",
    fromMukkom: "Approx. 35 km · 1 hr 10 min",
    tips: [
      "The rocks are slippery; travel shoes are better than sandals.",
      "Facilities are basic — carry water and snacks.",
    ],
  },
  {
    slug: "kozhikode-food",
    name: "Kozhikode Food Trail",
    region: "kozhikode",
    district: "Kozhikode",
    image: "/images/kozhikode-food.jpg",
    imageAlt: "Malabar chicken biryani served in Kozhikode, Kerala",
    tagline: "The Malabar food capital",
    summary:
      "Biryani, halwa, pathiri, sulaimani and seafood — a food culture shaped by Arab, Mappila and coastal traditions.",
    description: [
      "Kozhikode's food is one of the strongest reasons to visit. The city's Mappila kitchens combine Kerala spices with Arab influences: fragrant biryanis, slow-cooked meat, pathiri rice pancakes and rich coconut curries.",
      "Then there is the sweet side — Kozhikode halwa, made in huge copper vessels and sold in slabs, along with banana chips, achappam and more. A guided food walk is the best way to taste widely without over-ordering; otherwise, follow the locals.",
    ],
    highlights: [
      "Malabar chicken and mutton biryani",
      "Kozhikode halwa and banana chips",
      "Pathiri, irachi curry and seafood",
      "Sulaimani tea and old-school cafés",
    ],
    thingsToDo: [
      "Take an evening food walk through the old city",
      "Buy halwa from a traditional shop on SM Street",
      "Try a Mappila home-style meal",
    ],
    bestTime: "Year-round; Ramadan evenings are especially lively",
    idealDuration: "Half day",
    nearestAirport: "Calicut International Airport (CCJ), approx. 28 km",
    nearestRailway: "Kozhikode Railway Station (CLT)",
    fromMukkom: "Approx. 38 km · 1 hr",
    tips: [
      "Go hungry and share dishes — portions are generous.",
      "Ask about vegetarian options; Malabar vegetarian food is excellent too.",
    ],
  },
  {
    slug: "fort-kochi",
    name: "Fort Kochi",
    region: "kochi",
    district: "Ernakulam",
    image: "/images/fort-kochi.jpg",
    imageAlt: "Chinese fishing nets and waterfront at Fort Kochi, Kerala",
    tagline: "Kerala's colonial quarter",
    summary:
      "A walkable seaside neighbourhood of Portuguese, Dutch and British heritage, art cafés and the iconic Chinese fishing nets.",
    description: [
      "Fort Kochi is where Kerala's maritime history is easiest to read. Portuguese churches, Dutch warehouses and British bungalows sit side by side on quiet lanes, interspersed with galleries, bakeries and boutique hotels.",
      "The neighbourhood is compact enough to explore on foot or by bicycle. Come for the fishing nets at sunset, stay for the street art, the spice shops and the unhurried café culture.",
    ],
    highlights: [
      "Chinese fishing nets at sunset",
      "St Francis Church and Santa Cruz Basilica",
      "Dutch Cemetery and colonial lanes",
      "Art galleries, cafés and boutiques",
      "Kochi-Muziris Biennale (seasonal)",
    ],
    thingsToDo: [
      "Walk from the fishing nets to Mattancherry",
      "Browse contemporary art galleries",
      "Take a harbour ferry to Ernakulam",
      "Eat a Kerala-Portuguese fusion meal",
    ],
    bestTime: "October to March",
    idealDuration: "1–2 days",
    nearestAirport: "Cochin International Airport (COK), approx. 40 km",
    nearestRailway: "Ernakulam Junction (ERS), approx. 12 km",
    fromMukkom: "Approx. 190 km · 4 hr 30 min",
    tips: [
      "The best way to see Fort Kochi is on foot; park once and walk.",
      "Visit the fishing nets around 5:30 PM for the best light.",
    ],
    featured: true,
  },
  {
    slug: "chinese-fishing-nets",
    name: "Chinese Fishing Nets",
    region: "kochi",
    district: "Ernakulam",
    image: "/images/chinese-fishing-nets.jpg",
    imageAlt: "Iconic cantilevered Chinese fishing nets on the Kochi waterfront",
    tagline: "Kochi's most photographed silhouette",
    summary:
      "Huge cantilevered nets operated by teams of fishermen — a living piece of Kochi's trading history.",
    description: [
      "The Chinese fishing nets, or cheena vala, have been part of the Kochi waterfront for centuries. Each net is a 10-metre cantilever structure balanced with stones, lowered and raised by a team of fishermen using ropes and counterweights.",
      "They are best seen at sunset along Vasco da Gama Square, where the silhouettes frame the water. Local fishermen often invite visitors to help pull the ropes — a small tip is appreciated.",
    ],
    highlights: [
      "Giant cantilevered fishing nets in action",
      "Sunset photography along the promenade",
      "Fresh catch sold nearby",
      "Historic Vasco da Gama Square",
    ],
    thingsToDo: [
      "Watch the nets being lowered at sunset",
      "Photograph them from the promenade",
      "Buy fresh fish and have it cooked nearby",
    ],
    bestTime: "October to March; late afternoon",
    idealDuration: "1 hour",
    nearestAirport: "Cochin International Airport (COK), approx. 40 km",
    nearestRailway: "Ernakulam Junction (ERS), approx. 12 km",
    fromMukkom: "Approx. 190 km · 4 hr 30 min",
    tips: [
      "Ask before helping with the ropes and offer a small tip.",
      "The area is busiest at sunset — arrive 30 minutes early.",
    ],
  },
  {
    slug: "mattancherry-palace",
    name: "Mattancherry Palace",
    region: "kochi",
    district: "Ernakulam",
    image: "/images/mattancherry-palace.jpg",
    imageAlt: "The Dutch Palace at Mattancherry in Kochi, Kerala",
    tagline: "Murals, maharajas and a 16th-century palace",
    summary:
      "Also called the Dutch Palace, this 1555 palace holds some of Kerala's finest temple murals and royal collections.",
    description: [
      "Built by the Portuguese around 1555 for the Raja of Kochi and later renovated by the Dutch, Mattancherry Palace is a modest-looking building with an extraordinary interior. Its walls are covered in detailed mythological murals in the Kerala style.",
      "The palace museum displays royal furniture, palanquins, coins and artefacts, and gives a useful introduction to the Kochi royal family and the region's colonial trade. It is a short walk from Jew Town and the Paradesi Synagogue, so pair the two.",
    ],
    highlights: [
      "16th-century Kerala temple murals",
      "Royal artefacts and palanquins",
      "Dutch colonial architecture",
      "Close to Jew Town and spice markets",
    ],
    thingsToDo: [
      "Study the Ramayana murals in the coronation hall",
      "Visit the on-site museum",
      "Walk to Jew Town for lunch and shopping",
    ],
    bestTime: "October to March",
    idealDuration: "1–2 hours",
    nearestAirport: "Cochin International Airport (COK), approx. 40 km",
    nearestRailway: "Ernakulam Junction (ERS), approx. 12 km",
    fromMukkom: "Approx. 190 km · 4 hr 30 min",
    tips: [
      "Check opening days — the palace closes on Fridays and some public holidays.",
      "Photography rules vary by gallery; follow the signage.",
    ],
  },
  {
    slug: "jew-town",
    name: "Jew Town",
    region: "kochi",
    district: "Ernakulam",
    image: "/images/jew-town.jpg",
    imageAlt: "The Paradesi Synagogue in Jew Town, Kochi, Kerala",
    tagline: "Antiques, spice and coexistence",
    summary:
      "A historic lane beside the Paradesi Synagogue, lined with antique shops, spice warehouses and old Kochi houses.",
    description: [
      "Jew Town grew around the Paradesi Synagogue, built in 1568, and was home to Kochi's Jewish community for centuries. Today the narrow street is a lively market for antiques, textiles, brassware and spices, with the synagogue still at its heart.",
      "The area is atmospheric but touristy; go early, look beyond the first row of shops, and step into the spice godowns where pepper, cardamom and ginger are still sorted by hand.",
    ],
    highlights: [
      "Paradesi Synagogue and its hand-painted tiles",
      "Antique and curio shops",
      "Spice warehouses and wholesale markets",
      "Historic Dutch and Jewish architecture",
    ],
    thingsToDo: [
      "Visit the Paradesi Synagogue (check timings)",
      "Buy spices directly from a warehouse",
      "Browse antique shops and local art",
      "Walk to Mattancherry Palace",
    ],
    bestTime: "October to March; weekday mornings are quieter",
    idealDuration: "2–3 hours",
    nearestAirport: "Cochin International Airport (COK), approx. 40 km",
    nearestRailway: "Ernakulam Junction (ERS), approx. 12 km",
    fromMukkom: "Approx. 190 km · 4 hr 30 min",
    tips: [
      "The synagogue has dress and photography rules; check before entering.",
      "Bargaining is expected in antique shops — compare prices first.",
    ],
  },
  {
    slug: "santa-cruz-basilica",
    name: "Santa Cruz Basilica",
    region: "kochi",
    district: "Ernakulam",
    image: "/images/santa-cruz-basilica.jpg",
    imageAlt: "The white facade of Santa Cruz Basilica in Fort Kochi, Kerala",
    tagline: "A Portuguese legacy in white",
    summary:
      "One of Kerala's oldest churches, first built in 1505 and raised to basilica status in 1984, with a richly painted interior.",
    description: [
      "Santa Cruz Basilica began as a Portuguese church in 1505 and was rebuilt in its present form in the late 19th century. Its white Gothic façade and tall twin spires are a familiar Fort Kochi landmark.",
      "Inside, the ceiling is painted with scenes from the life of Christ, and the quiet nave offers a cool escape from the coastal heat. It remains an active parish, so visit respectfully and avoid service times.",
    ],
    highlights: [
      "19th-century Gothic Revival architecture",
      "Painted ceiling and stained glass",
      "Historic 1505 origins",
      "Central Fort Kochi location",
    ],
    thingsToDo: [
      "Visit the basilica and its small museum",
      "Attend a Sunday service if you wish",
      "Walk to St Francis Church nearby",
    ],
    bestTime: "October to March",
    idealDuration: "30–45 minutes",
    nearestAirport: "Cochin International Airport (COK), approx. 40 km",
    nearestRailway: "Ernakulam Junction (ERS), approx. 12 km",
    fromMukkom: "Approx. 190 km · 4 hr 30 min",
    tips: [
      "Dress modestly and keep noise low during prayer.",
      "Check visiting hours; the church closes during services.",
    ],
  },
  {
    slug: "munnar",
    name: "Munnar",
    region: "munnar",
    district: "Idukki",
    image: "/images/munnar.jpg",
    imageAlt: "Rolling tea hills and mist around Munnar in the Western Ghats",
    tagline: "Kerala's tea country",
    summary:
      "A cool hill station at 1,600 m, surrounded by tea estates, waterfalls, wildlife parks and some of India's best mountain drives.",
    description: [
      "Munnar sits where three mountain streams meet, at the heart of Kerala's tea industry. The landscape is a patchwork of emerald tea gardens, shola forest and rocky peaks, often wrapped in mist by late afternoon.",
      "It is the most polished of Kerala's hill stations, with good hotels, cafés and roads, but the real appeal is the outdoors: Eravikulam's Nilgiri tahr, the lake at Mattupetty, the echo point, and sunrise at Top Station. Allow at least two nights.",
    ],
    highlights: [
      "Endless tea plantations and the Tea Museum",
      "Eravikulam National Park and Nilgiri tahr",
      "Mattupetty Dam and Kundala Lake",
      "Echo Point and Top Station viewpoints",
      "Attukal and Chinnakanal waterfalls",
    ],
    thingsToDo: [
      "Walk through a working tea estate",
      "Spot Nilgiri tahr at Eravikulam",
      "Boat on Mattupetty and Kundala lakes",
      "Drive to Top Station for sunrise",
    ],
    bestTime: "September to May; mist and greenery peak after the monsoon",
    idealDuration: "2–3 days",
    nearestAirport: "Cochin International Airport (COK), approx. 110 km",
    nearestRailway: "Aluva Railway Station (AWY), approx. 110 km",
    fromMukkom: "Approx. 280 km · 7 hr",
    tips: [
      "Mornings are clearest; plan viewpoints before 10 AM.",
      "Eravikulam often closes for a few weeks during the calving season.",
    ],
    featured: true,
  },
  {
    slug: "tea-plantations",
    name: "Munnar Tea Plantations",
    region: "munnar",
    district: "Idukki",
    image: "/images/tea-plantations.jpg",
    imageAlt: "Tea pickers working in the green plantations of Munnar",
    tagline: "The green hills of Munnar",
    summary:
      "Miles of manicured tea bushes, colonial-era factories and tea tastings in the highlands around Munnar.",
    description: [
      "Tea is the reason Munnar exists as a destination. The first estates were planted in the 1880s, and today the hills are stitched with tea gardens that change colour with the light — bright green in the morning, deep jade under cloud.",
      "A plantation visit explains how the leaf is picked, withered, rolled and fired. The KDHP Tea Museum is a good introduction, while smaller estates offer quieter walks and tastings. The drive between Munnar and Mattupetty is especially beautiful.",
    ],
    highlights: [
      "Tea picking and processing demonstrations",
      "KDHP Tea Museum",
      "Estate walks and tastings",
      "Viewpoints along the Munnar–Mattupetty road",
    ],
    thingsToDo: [
      "Join a guided tea estate walk",
      "Visit the Tea Museum and buy fresh tea",
      "Photograph the pickers at work (ask first)",
    ],
    bestTime: "September to May",
    idealDuration: "Half day",
    nearestAirport: "Cochin International Airport (COK), approx. 110 km",
    nearestRailway: "Aluva Railway Station (AWY), approx. 110 km",
    fromMukkom: "Approx. 280 km · 7 hr",
    tips: [
      "Ask before photographing workers; a small purchase is a nice thank-you.",
      "Tea estate roads are private — stick to marked routes.",
    ],
  },
  {
    slug: "eravikulam-national-park",
    name: "Eravikulam National Park",
    region: "munnar",
    district: "Idukki",
    image: "/images/eravikulam.jpg",
    imageAlt: "Grassland and shola forest at Eravikulam National Park near Munnar",
    tagline: "Home of the Nilgiri tahr",
    summary:
      "A UNESCO-listed high-altitude park above Munnar, protecting the largest population of the endangered Nilgiri tahr.",
    description: [
      "Eravikulam covers 97 square kilometres of rolling grassland and shola forest, rising to Anamudi, the highest peak in southern India. It is the best place in Kerala to see the Nilgiri tahr, a mountain goat found only in the Western Ghats.",
      "Visitors enter at Rajamalai and walk a paved trail through the park, with tahr often grazing close by. The park is also famous for Neelakurinji, the purple flower that blooms once every 12 years — the last major bloom was in 2018.",
    ],
    highlights: [
      "Nilgiri tahr in their natural habitat",
      "Anamudi peak views",
      "Neelakurinji blooms (every 12 years)",
      "UNESCO World Heritage Western Ghats landscape",
    ],
    thingsToDo: [
      "Walk the Rajamalai trail with a guide",
      "Spot tahr and high-altitude birds",
      "Combine with Mattupetty and Top Station",
    ],
    bestTime: "September to May; avoid the monsoon",
    idealDuration: "2–3 hours",
    nearestAirport: "Cochin International Airport (COK), approx. 120 km",
    nearestRailway: "Aluva Railway Station (AWY), approx. 115 km",
    fromMukkom: "Approx. 285 km · 7 hr",
    tips: [
      "Entry is by shuttle from the Rajamalai gate; book early in peak season.",
      "Do not feed animals and stay on the trail.",
    ],
  },
  {
    slug: "mattupetty-dam",
    name: "Mattupetty Dam",
    region: "munnar",
    district: "Idukki",
    image: "/images/mattupetty-dam.jpg",
    imageAlt: "Mattupetty Dam and lake near Munnar, surrounded by hills",
    tagline: "Lake views and boat rides",
    summary:
      "A scenic dam and lake 13 km from Munnar, with boating, a dairy farm and easy access to Kundala and Top Station.",
    description: [
      "Mattupetty Dam holds back a long, blue lake between forested hills. It is a relaxed stop with pedal boats, a small garden and tea stalls, and it works well as part of the standard Munnar loop.",
      "Nearby, the Indo-Swiss Livestock Project at Mattupetty is a peaceful place to learn about dairy farming, and the road continues to Kundala Lake and Top Station. Go early for calm water and fewer buses.",
    ],
    highlights: [
      "Boating on Mattupetty Lake",
      "Indo-Swiss dairy farm",
      "Kundala Lake and cherry blossoms (seasonal)",
      "Scenic drive to Top Station",
    ],
    thingsToDo: [
      "Take a pedal or speedboat ride",
      "Visit the dairy farm",
      "Continue to Kundala Lake and Top Station",
    ],
    bestTime: "September to May",
    idealDuration: "2 hours",
    nearestAirport: "Cochin International Airport (COK), approx. 120 km",
    nearestRailway: "Aluva Railway Station (AWY), approx. 115 km",
    fromMukkom: "Approx. 290 km · 7 hr",
    tips: [
      "Boating queues are longest between 11 AM and 3 PM.",
      "The lake is not a swimming spot; follow boating safety rules.",
    ],
  },
  {
    slug: "echo-point",
    name: "Echo Point",
    region: "munnar",
    district: "Idukki",
    image: "/images/echo-point.jpg",
    imageAlt: "Echo Point lake and hills near Munnar, Kerala",
    tagline: "Shout across the lake",
    summary:
      "A natural echo point on the Munnar–Top Station road, where sound bounces off the hills across a quiet lake.",
    description: [
      "Echo Point is a small lake framed by steep hills, about 15 km from Munnar. The shape of the valley creates a natural echo — shout and the hills answer, which makes it a favourite with families and groups.",
      "It is a short roadside stop, but the setting is genuinely pretty, with tea stalls and a walking path. Combine it with Mattupetty and Top Station for a half-day highland loop.",
    ],
    highlights: [
      "Natural echo phenomenon",
      "Quiet lake and hill views",
      "Roadside tea stalls",
      "On the way to Top Station",
    ],
    thingsToDo: [
      "Try the echo from the viewing deck",
      "Walk along the lake edge",
      "Stop for hot tea and snacks",
    ],
    bestTime: "September to May; mornings are clearest",
    idealDuration: "45 minutes",
    nearestAirport: "Cochin International Airport (COK), approx. 125 km",
    nearestRailway: "Aluva Railway Station (AWY), approx. 120 km",
    fromMukkom: "Approx. 295 km · 7 hr 15 min",
    tips: [
      "It is a short stop — pair it with nearby viewpoints.",
      "Keep the area clean; bins are limited.",
    ],
  },
  {
    slug: "top-station",
    name: "Top Station",
    region: "munnar",
    district: "Idukki",
    image: "/images/top-station.jpg",
    imageAlt: "Sunrise view from Top Station near Munnar, Kerala",
    tagline: "Sunrise above the clouds",
    summary:
      "The highest viewpoint on the Munnar–Kodaikanal route, looking across the Western Ghats into Tamil Nadu.",
    description: [
      "Top Station sits at around 1,700 m on the old Munnar–Kodaikanal ropeway route. On a clear morning, the view drops away into the Theni valley and the blue ridges of the Western Ghats stretch to the horizon.",
      "The drive from Munnar takes about an hour and a half, passing Mattupetty, Echo Point and Kundala. It is worth starting before dawn to catch sunrise, but check the weather — cloud can close in quickly.",
    ],
    highlights: [
      "Panoramic Western Ghats views",
      "Sunrise above the cloud line",
      "Kurinjimala sanctuary (Neelakurinji)",
      "Scenic drive from Munnar",
    ],
    thingsToDo: [
      "Drive up for sunrise",
      "Photograph the valley from the viewpoint",
      "Walk the short trail to the old station",
    ],
    bestTime: "September to March; early morning",
    idealDuration: "Half day including the drive",
    nearestAirport: "Cochin International Airport (COK), approx. 140 km",
    nearestRailway: "Aluva Railway Station (AWY), approx. 130 km",
    fromMukkom: "Approx. 310 km · 7 hr 45 min",
    tips: [
      "Carry a jacket — it is cold and windy before sunrise.",
      "The last stretch is narrow; avoid driving in heavy rain or fog.",
    ],
  },
  {
    slug: "thekkady",
    name: "Thekkady",
    region: "thekkady",
    district: "Idukki",
    image: "/images/thekkady.jpg",
    imageAlt: "Periyar Lake winding through the forests of Thekkady, Kerala",
    tagline: "Wild Kerala",
    summary:
      "The gateway to Periyar Tiger Reserve — boat safaris, bamboo rafting, spice gardens and forest walks.",
    description: [
      "Thekkady is the tourist town beside Periyar Tiger Reserve, one of India's most important protected areas. The reserve covers 925 square kilometres of evergreen forest, grassland and lake, home to tigers, elephants, gaur and over 260 bird species.",
      "The classic experience is the boat safari on Periyar Lake, but the town also offers bamboo rafting, nature walks, spice plantation tours and cultural performances. It is a great counterpoint to Kerala's beaches and backwaters.",
    ],
    highlights: [
      "Periyar Tiger Reserve and lake safari",
      "Bamboo rafting and guided forest walks",
      "Spice plantations in Kumily",
      "Kathakali and kalaripayattu performances",
    ],
    thingsToDo: [
      "Take an early boat safari on Periyar Lake",
      "Join a guided spice garden tour",
      "Try bamboo rafting (book ahead)",
      "Watch a Kathakali or kalari show",
    ],
    bestTime: "October to March",
    idealDuration: "2 days",
    nearestAirport: "Madurai Airport (IXM), approx. 140 km; Kochi (COK), approx. 190 km",
    nearestRailway: "Kottayam Railway Station (KTYM), approx. 115 km",
    fromMukkom: "Approx. 300 km · 7 hr 30 min",
    tips: [
      "Book the boat safari online in advance — morning slots sell out.",
      "Carry binoculars and insect repellent for forest walks.",
    ],
    featured: true,
  },
  {
    slug: "periyar-lake",
    name: "Periyar Lake",
    region: "thekkady",
    district: "Idukki",
    image: "/images/periyar-lake.jpg",
    imageAlt: "Boat safari on Periyar Lake inside the Thekkady wildlife reserve",
    tagline: "A safari on water",
    summary:
      "The artificial lake at the heart of Periyar Tiger Reserve, best explored by boat at dawn.",
    description: [
      "Periyar Lake was formed in 1895 when the Mullaperiyar dam was built across the Periyar river. The drowned forest created a rich aquatic habitat, and the lake is now the easiest place to see wildlife in the reserve.",
      "Boats leave from Thekkady jetty through the morning. Elephants, gaur and deer often come to the water's edge, while kingfishers and hornbills move through the trees. The light and silence early in the day are the real reward.",
    ],
    highlights: [
      "Boat safaris through the reserve",
      "Elephant, gaur and deer sightings",
      "Birdlife including hornbills and kingfishers",
      "Sunrise over the lake",
    ],
    thingsToDo: [
      "Take the first boat of the morning",
      "Bring binoculars for wildlife viewing",
      "Walk the lakeside nature trail after the ride",
    ],
    bestTime: "October to March; early morning",
    idealDuration: "2–3 hours",
    nearestAirport: "Madurai Airport (IXM), approx. 140 km",
    nearestRailway: "Kottayam Railway Station (KTYM), approx. 115 km",
    fromMukkom: "Approx. 300 km · 7 hr 30 min",
    tips: [
      "Keep noise to a minimum and stay seated on the boat.",
      "Mornings are cool and misty — carry a light layer.",
    ],
  },
  {
    slug: "spice-plantations",
    name: "Spice Plantations",
    region: "thekkady",
    district: "Idukki",
    image: "/images/spice-plantations.jpg",
    imageAlt: "Cardamom and pepper growing on a spice plantation near Thekkady",
    tagline: "The scent of the high ranges",
    summary:
      "Working cardamom, pepper, cinnamon and clove gardens around Kumily, best explored with a local guide.",
    description: [
      "The high ranges around Thekkady produce some of India's best cardamom, black pepper, cinnamon, nutmeg and cloves. Many estates welcome visitors for guided walks that explain how each spice grows, is harvested and processed.",
      "A good tour ends with a tasting and a chance to buy directly from the farm. It is an easy, family-friendly experience and a useful counterpoint to the wildlife of Periyar.",
    ],
    highlights: [
      "Cardamom, pepper and clove gardens",
      "Guided walks with estate families",
      "Spice tasting and direct purchases",
      "Ayurvedic herb gardens",
    ],
    thingsToDo: [
      "Take a guided spice garden tour",
      "Buy fresh cardamom and pepper",
      "Learn about Ayurvedic plants",
    ],
    bestTime: "September to March",
    idealDuration: "2 hours",
    nearestAirport: "Madurai Airport (IXM), approx. 140 km",
    nearestRailway: "Kottayam Railway Station (KTYM), approx. 115 km",
    fromMukkom: "Approx. 295 km · 7 hr 30 min",
    tips: [
      "Buy from estates rather than roadside stalls for better quality.",
      "Ask before touching plants or entering cultivated areas.",
    ],
  },
  {
    slug: "gavi",
    name: "Gavi",
    region: "gavi",
    district: "Pathanamthitta",
    image: "/images/gavi.jpg",
    imageAlt: "Forest and lake scenery at Gavi eco-tourism in Kerala",
    tagline: "Kerala's quiet wilderness",
    summary:
      "A remote eco-tourism hamlet on the edge of Periyar Tiger Reserve, with forest safaris, boating and plantation stays.",
    description: [
      "Gavi is a small forest settlement inside the Ranni division, surrounded by evergreen forest and tea plantations. It was developed as a community eco-tourism project and remains deliberately low-key: limited vehicles, guided safaris and simple forest accommodation.",
      "The appeal is the silence. Days are spent on jeep safaris, walking to Gavi Lake, birdwatching and visiting a cardamom estate; evenings are for campfires and early nights. It is ideal for nature lovers who want to slow down.",
    ],
    highlights: [
      "Guided forest jeep safaris",
      "Gavi Lake and bamboo rafting",
      "Elephant and gaur sightings",
      "Plantation walks and forest stays",
    ],
    thingsToDo: [
      "Book a forest safari with the eco-tourism office",
      "Walk to Gavi Lake",
      "Take a guided birdwatching walk",
      "Stay overnight in a forest hut",
    ],
    bestTime: "September to March; avoid heavy monsoon",
    idealDuration: "1–2 days",
    nearestAirport: "Madurai Airport (IXM), approx. 150 km; Kochi (COK), approx. 180 km",
    nearestRailway: "Kottayam Railway Station (KTYM), approx. 120 km",
    fromMukkom: "Approx. 330 km · 8 hr",
    tips: [
      "Entry is controlled — book safaris and stays in advance.",
      "There is little mobile signal; download maps before you go.",
    ],
  },
  {
    slug: "alleppey",
    name: "Alleppey",
    region: "kerala",
    district: "Alappuzha",
    image: "/images/alleppey.jpg",
    imageAlt: "Traditional houseboat cruising the backwaters of Alappuzha, Kerala",
    tagline: "The Venice of the East",
    summary:
      "Alappuzha's canals, paddy fields and houseboats make it the classic Kerala backwater experience.",
    description: [
      "Alappuzha — Alleppey — is the postcard image of Kerala: a slow-moving houseboat, palm trees leaning over the water, and a sky turning pink behind the paddy fields. The town sits between the Arabian Sea and the Vembanad lake, crisscrossed by canals.",
      "A houseboat cruise is the main draw, but Alappuzha is also good on foot and by canoe. The Nehru Trophy snake boat race, the coir industry and the old lighthouse add layers beyond the postcard.",
    ],
    highlights: [
      "Overnight houseboat cruises",
      "Vembanad Lake and canal villages",
      "Nehru Trophy snake boat race (August)",
      "Alappuzha Beach and lighthouse",
      "Coir and boat-building traditions",
    ],
    thingsToDo: [
      "Cruise the backwaters by houseboat or canoe",
      "Walk through a canal-side village",
      "Visit the lighthouse and beach",
      "Eat karimeen (pearl spot) prepared in banana leaf",
    ],
    bestTime: "November to February; September–March for clear skies",
    idealDuration: "1–2 days",
    nearestAirport: "Cochin International Airport (COK), approx. 85 km",
    nearestRailway: "Alappuzha Railway Station (ALLP)",
    fromMukkom: "Approx. 250 km · 6 hr",
    tips: [
      "Choose a houseboat with a clear route and licensed operator.",
      "Book overnight cruises in advance during December and January.",
    ],
    featured: true,
  },
  {
    slug: "kumarakom",
    name: "Kumarakom",
    region: "kerala",
    district: "Kottayam",
    image: "/images/kumarakom.jpg",
    imageAlt: "Vembanad Lake at Kumarakom with boats and palm-lined shores",
    tagline: "Backwater calm, birdlife and ayurveda",
    summary:
      "A cluster of islands on Vembanad Lake, known for bird sanctuary, luxury resorts and slow backwater days.",
    description: [
      "Kumarakom is a village of islands on the eastern shore of Vembanad Lake, about 15 km from Kottayam. It is quieter and more spread out than Alappuzha, with resorts set among coconut groves and paddy fields.",
      "The bird sanctuary is a highlight for nature lovers, and the lake is ideal for canoe rides, sunset cruises and ayurvedic retreats. It is a good choice for couples and families who want the backwaters without the bustle.",
    ],
    highlights: [
      "Kumarakom Bird Sanctuary",
      "Vembanad Lake cruises and canoe rides",
      "Ayurvedic resorts and wellness stays",
      "Sunset over the lake",
    ],
    thingsToDo: [
      "Take a birdwatching walk in the sanctuary",
      "Canoe through the canals",
      "Book an ayurvedic massage",
      "Take a sunset cruise on Vembanad",
    ],
    bestTime: "September to March; migratory birds from December",
    idealDuration: "1–2 days",
    nearestAirport: "Cochin International Airport (COK), approx. 80 km",
    nearestRailway: "Kottayam Railway Station (KTYM), approx. 16 km",
    fromMukkom: "Approx. 230 km · 5 hr 30 min",
    tips: [
      "Birdwatching is best at dawn and dusk.",
      "Choose a resort with a genuine ayurvedic doctor if wellness is the focus.",
    ],
  },
  {
    slug: "vagamon",
    name: "Vagamon",
    region: "kerala",
    district: "Idukki",
    image: "/images/vagamon.jpg",
    imageAlt: "Green meadows and rocky hills at Vagamon in Kerala",
    tagline: "Meadows in the mist",
    summary:
      "A quiet hill town of rolling meadows, pine forests and paragliding launches, spread across the Idukki–Kottayam border.",
    description: [
      "Vagamon is a softer, less developed hill station than Munnar. Its main attractions are the meadows — wide grassy slopes at around 1,100 m — along with pine forests, tea gardens and the rocky Thangalpara pilgrimage site.",
      "Adventure travellers come for paragliding and trekking, while families enjoy the cool weather and easy walks. It is also a good stop between Thekkady and Kumarakom.",
    ],
    highlights: [
      "Vagamon meadows and pine forest",
      "Paragliding and trekking",
      "Thangalpara and Kurisumala",
      "Tea gardens and quiet homestays",
    ],
    thingsToDo: [
      "Walk the meadows at sunrise",
      "Try paragliding (weather permitting)",
      "Visit Thangalpara and Kurisumala",
      "Explore the pine forest",
    ],
    bestTime: "September to May",
    idealDuration: "1–2 days",
    nearestAirport: "Cochin International Airport (COK), approx. 100 km",
    nearestRailway: "Kottayam Railway Station (KTYM), approx. 65 km",
    fromMukkom: "Approx. 240 km · 6 hr",
    tips: [
      "Mornings are clear; mist often arrives by afternoon.",
      "Book paragliding only with certified operators.",
    ],
  },
  {
    slug: "athirappilly",
    name: "Athirappilly Falls",
    region: "kerala",
    district: "Thrissur",
    image: "/images/athirappilly.jpg",
    imageAlt: "Athirappilly Falls on the Chalakudy river in Kerala",
    tagline: "The Niagara of India",
    summary:
      "Kerala's largest waterfall, an 80-foot curtain of water on the Chalakudy river, surrounded by rainforest.",
    description: [
      "Athirappilly is the biggest and most dramatic waterfall in Kerala. The Chalakudy river drops about 80 feet in a wide, powerful curtain, especially after the monsoon, and the spray can be felt from the viewing area.",
      "The falls are set in the Vazhachal forest, home to hornbills and the rare Cochin forest cane turtle. The walk from the ticket counter to the viewpoint is easy, and the nearby Vazhachal falls make for a good second stop.",
    ],
    highlights: [
      "80-foot main waterfall",
      "Vazhachal and Charpa falls nearby",
      "Rainforest birdlife",
      "Easy viewpoint access",
    ],
    thingsToDo: [
      "Visit the main falls viewpoint",
      "Continue to Vazhachal falls",
      "Look for hornbills along the forest road",
    ],
    bestTime: "June to September for volume; October to January for easier access",
    idealDuration: "Half day",
    nearestAirport: "Cochin International Airport (COK), approx. 55 km",
    nearestRailway: "Chalakudy Railway Station (CKI), approx. 30 km",
    fromMukkom: "Approx. 180 km · 4 hr 30 min",
    tips: [
      "Swimming is prohibited — the current is extremely strong.",
      "Avoid the falls during peak monsoon flash-flood warnings.",
    ],
  },
  {
    slug: "varkala",
    name: "Varkala",
    region: "kerala",
    district: "Thiruvananthapuram",
    image: "/images/varkala.jpg",
    imageAlt: "Red laterite cliffs above Varkala beach in Kerala",
    tagline: "Cliffs above the Arabian Sea",
    summary:
      "A unique cliff-top beach town with mineral springs, a temple and a long stretch of sand below the red laterite cliffs.",
    description: [
      "Varkala is the only place in Kerala where cliffs drop straight to the sea. The north cliff is lined with cafés, yoga studios and small hotels, while the beach below is wide and walkable for kilometres.",
      "It is also a pilgrimage centre: the Janardanaswamy temple and the Papanasam beach, believed to wash away sins, attract devotees alongside travellers. The blend of spiritual and seaside makes it different from Kerala's other beaches.",
    ],
    highlights: [
      "Red laterite cliffs and Papanasam beach",
      "Janardanaswamy Temple",
      "Natural mineral springs",
      "Cliff-top cafés and yoga",
      "Sunset from the north cliff",
    ],
    thingsToDo: [
      "Walk the cliff path at sunset",
      "Swim at Papanasam beach (carefully)",
      "Visit the temple and mineral springs",
      "Take a yoga class",
    ],
    bestTime: "October to March",
    idealDuration: "2–3 days",
    nearestAirport: "Trivandrum International Airport (TRV), approx. 50 km",
    nearestRailway: "Varkala Sivagiri Railway Station (VAK)",
    fromMukkom: "Approx. 320 km · 7 hr 30 min",
    tips: [
      "The cliff path is uneven — wear shoes after dark.",
      "Swim only in the lifeguarded area; there are strong currents.",
    ],
  },
  {
    slug: "kovalam",
    name: "Kovalam",
    region: "kerala",
    district: "Thiruvananthapuram",
    image: "/images/kovalam.jpg",
    imageAlt: "Crescent-shaped Kovalam Beach near Thiruvananthapuram, Kerala",
    tagline: "Kerala's classic beach escape",
    summary:
      "Three crescent beaches, a landmark lighthouse and a long tradition of ayurveda and seaside relaxation.",
    description: [
      "Kovalam became Kerala's first big beach destination and still delivers: three sheltered coves, a lighthouse on a rocky headland, and a promenade of cafés and shops. It is family-friendly and easy to reach from Thiruvananthapuram.",
      "The main Lighthouse Beach is the liveliest, Hawah Beach is quieter, and Samudra Beach to the north is the most relaxed. Ayurvedic treatments, seafood and sunset walks are the standard routine.",
    ],
    highlights: [
      "Lighthouse Beach and the 1903 lighthouse",
      "Hawah and Samudra beaches",
      "Ayurvedic treatments and yoga",
      "Seafood and sunset promenade",
    ],
    thingsToDo: [
      "Climb the lighthouse for coastal views",
      "Walk between the three beaches",
      "Book an ayurvedic massage",
      "Take a day trip to Padmanabhaswamy Temple",
    ],
    bestTime: "October to March",
    idealDuration: "2–3 days",
    nearestAirport: "Trivandrum International Airport (TRV), approx. 15 km",
    nearestRailway: "Thiruvananthapuram Central (TVC), approx. 16 km",
    fromMukkom: "Approx. 350 km · 8 hr",
    tips: [
      "The undertow can be strong; follow lifeguard flags.",
      "Choose ayurvedic centres with qualified therapists and clear pricing.",
    ],
  },
];

export const featuredDestinations = destinations.filter((d) => d.featured);

export function getDestination(slug: string) {
  return destinations.find((d) => d.slug === slug);
}

export function destinationsByRegion(region: RegionId) {
  return destinations.filter((d) => d.region === region);
}

export function regionLabel(region: RegionId) {
  return regions.find((r) => r.id === region)?.label ?? "Kerala";
}
