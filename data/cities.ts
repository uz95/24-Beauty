export type City = {
  slug: string;
  name: string;
  /** Hour that colours the sky on this city's page. */
  hour: number;
  image: string;
  alt: string;
  position?: string;
  title: string;
  description: string;
  lead: string;
  heading: string;
  body: string[];
  /** What people tend to need here, each pointing at one service. */
  moments: Array<{ title: string; text: string; service: string }>;
  areasHeading: string;
  areas: string[];
  faqs: Array<{ question: string; answer: string }>;
  nearby: string[];
};

// Each city has its own text. If you add one, write it fresh: search engines
// ignore, or penalise, pages where only the city name changes.
export const cities: City[] = [
  {
    slug: "dubai",
    name: "Dubai",
    hour: 18.7,
    image: "/images/hero-beauty-service.jpg",
    alt: "Two stylists working beside a window over Dubai at sunset",
    title: "Home Salon Dubai | Hair, Makeup & Nails at Home 24/7 | HomeSalon24",
    description:
      "Home salon service in Dubai, day and night. Hair, makeup, nails, lashes, facials, waxing and massage in Dubai Marina, Downtown, Palm Jumeirah, Business Bay and more. Book on WhatsApp.",
    lead: "Hair, makeup, nails and more in your apartment, villa or hotel room, from Dubai Marina to Mirdif.",
    heading: "A city that gets ready at all hours",
    body: [
      "Dubai dinners start late, flights leave at 3 am and brides start their makeup before sunrise. A salon with closing times doesn't fit that, so ours has none. You choose the hour, and a stylist comes to you with the kit.",
      "Most towers have a security desk or a visitor parking rule. Send us the building name, tower and apartment number when you book, and let reception know someone is coming. It saves ten minutes at the door.",
    ],
    moments: [
      { title: "Dinner Downtown, ready from home", text: "Makeup and a blow-dry in your own apartment, finished right before you leave.", service: "Makeup" },
      { title: "A hotel room on the Palm", text: "Hair and nails for guests who would rather not spend a holiday morning in a salon.", service: "Hair" },
      { title: "The wedding morning", text: "Bride, mother and bridesmaids in one villa or suite. Tell us how many people and the time of the first photo.", service: "Bridal" },
    ],
    areasHeading: "Areas we visit in Dubai",
    areas: ["Dubai Marina", "Palm Jumeirah", "Downtown Dubai", "Business Bay", "Jumeirah", "JBR", "Dubai Hills", "Arabian Ranches", "Mirdif", "Al Barsha", "Emirates Hills", "DIFC", "City Walk", "Bluewaters Island", "Dubai Sports City", "Motor City", "Deira", "Bur Dubai", "Al Furjan"],
    faqs: [
      { question: "Can I get a stylist in Dubai late at night?", answer: "Yes, bookings run through the night. A late or same-day visit depends on who is free near you, so message as early as you can. Late-night visits may carry an extra charge, which we confirm first." },
      { question: "Do you come to hotels in Dubai?", answer: "Yes. Send the hotel name and room number, and tell the front desk to expect a visitor. Some hotels ask guests to register visitors in advance." },
      { question: "How much does a blow-dry at home in Dubai cost?", answer: "Blow-dry and styling starts from AED 180. The final price depends on your hair length and the style, and we confirm it on WhatsApp before the visit." },
    ],
    nearby: ["sharjah", "ajman", "abu-dhabi"],
  },
  {
    slug: "abu-dhabi",
    name: "Abu Dhabi",
    hour: 8.5,
    image: "/images/service-facial-home.png",
    alt: "Facial treatment at home beside a window over the city",
    position: "38% 50%",
    title: "Home Salon Abu Dhabi | Hair, Makeup, Nails & Facials at Home",
    description:
      "Book a home salon in Abu Dhabi. Hair, makeup, nails, lashes, facials and massage on Al Reem Island, Yas Island, Saadiyat, Khalifa City and across the city. Prices from AED 120.",
    lead: "Salon visits on the islands and the mainland, from Al Reem to Khalifa City.",
    heading: "Island to island, without the drive",
    body: [
      "In Abu Dhabi, a one-hour appointment can mean two bridges and a parking search. Having the stylist come to you gives that time back, whether you live in a tower on Al Reem Island or a villa in Khalifa City.",
      "Because the city is spread out, it helps to group things together. Nails while your colour develops, or a facial for you and a blow-dry for your sister, makes better use of one visit than two separate trips.",
    ],
    moments: [
      { title: "Race and concert weekends on Yas Island", text: "Everyone gets ready at the same hour on event evenings, so book your makeup or hair a few days ahead.", service: "Makeup" },
      { title: "A quiet facial on Saadiyat", text: "Bring nothing but a towel. Good for the day before an event, not the hour before.", service: "Facial" },
      { title: "Family villas in Khalifa City", text: "One visit for two or three people, with each service written into the same booking.", service: "Nails" },
    ],
    areasHeading: "Areas we visit in Abu Dhabi",
    areas: ["Al Reem Island", "Yas Island", "Saadiyat Island", "Al Maryah Island", "Al Raha Beach", "Khalifa City", "Corniche", "Al Khalidiyah", "Al Bateen", "Masdar City", "Mohammed Bin Zayed City", "Al Reef"],
    faqs: [
      { question: "Is there an extra charge for Abu Dhabi visits?", answer: "Transport may be added, depending on your area and the time. We tell you the amount on WhatsApp before you confirm, so there is nothing to discover at the door." },
      { question: "How early should I book in Abu Dhabi?", answer: "A day ahead gives you the best choice of times. For weddings and big event weekends, book one to two weeks ahead. Same-day visits are possible when someone is free nearby." },
      { question: "Can one visit cover several people?", answer: "Yes. The booking page takes up to three people and three services. For a bigger group, message us on WhatsApp with the list and we'll plan the order." },
    ],
    nearby: ["al-ain", "dubai"],
  },
  {
    slug: "sharjah",
    name: "Sharjah",
    hour: 16.4,
    image: "/images/service-nails-manicure.jpg",
    alt: "Hands with a fresh French manicure",
    position: "50% 20%",
    title: "Home Salon Sharjah | Ladies Beauty Services at Home | HomeSalon24",
    description:
      "Ladies home salon in Sharjah. Hair, nails, waxing, threading, facials and bridal makeup in Al Majaz, Al Khan, Al Nahda, Muwaileh and Aljada. Private visits, booked on WhatsApp.",
    lead: "Private beauty appointments in Al Majaz, Al Nahda, Muwaileh and the rest of the city.",
    heading: "Your own living room, with the door closed",
    body: [
      "The case for a home visit in Sharjah is privacy. There is no shop window and no waiting area. If you would like a female professional, say so in the booking and we will tell you which times are possible.",
      "The other reason is the road. If you work in Dubai and live in Sharjah, the evening commute uses up the hour you had planned for yourself. A visit at 8 or 9 pm, once you're home, is often easier.",
    ],
    moments: [
      { title: "After the Dubai commute", text: "An evening manicure or pedicure at home, once the traffic is behind you.", service: "Nails" },
      { title: "Waxing and threading in private", text: "Regular upkeep in your own room. Book the next visit before this one ends.", service: "Waxing" },
      { title: "Engagement and henna nights", text: "Hair and makeup for you and your guests, at the house where everyone is gathering.", service: "Bridal" },
    ],
    areasHeading: "Areas we visit in Sharjah",
    areas: ["Al Majaz", "Al Khan", "Al Nahda", "Al Taawun", "Al Qasimia", "Al Mamzar", "Muwaileh", "Aljada", "University City", "Tilal City"],
    faqs: [
      { question: "Can I ask for a lady beautician in Sharjah?", answer: "Yes. Write it in the notes when you book. We confirm who is coming before the visit." },
      { question: "Do you do waxing and threading at home in Sharjah?", answer: "Yes. Waxing starts from AED 180, depending on the area. Threading is priced on request, so ask for it in your WhatsApp message." },
      { question: "I live in Al Nahda. Is that Sharjah or Dubai for you?", answer: "There is an Al Nahda on each side of the border and we visit both. Share your location pin with the booking so your stylist drives to the right one." },
    ],
    nearby: ["dubai", "ajman", "umm-al-quwain"],
  },
  {
    slug: "ajman",
    name: "Ajman",
    hour: 17.3,
    image: "/images/gallery-waves.jpg",
    alt: "Natural honey-coloured waves after a styling session",
    title: "Home Salon Ajman | Hair, Nails & Makeup at Your Door | HomeSalon24",
    description:
      "Home salon visits in Ajman, including Al Nuaimiya, Al Rashidiya, Ajman Corniche, Al Jurf and Al Zorah. Hair, nails, lashes, makeup and facials. Book a time on WhatsApp.",
    lead: "Hair, nails and lashes at home, from the Corniche towers to the villas in Al Rawda.",
    heading: "A small emirate with no need to leave it",
    body: [
      "Ajman is the smallest emirate, and people here are used to driving to Sharjah or Dubai for a specialist. For colour, lash extensions or bridal makeup, you can skip that and have the specialist drive to you.",
      "The road in through Sharjah is busiest at rush hour, so late morning and early afternoon are the easiest times to reach you. If you need an evening, book a day or two ahead.",
    ],
    moments: [
      { title: "Colour without the round trip", text: "Root touch-ups, balayage and toner take hours. Spend them at home, not in a salon chair two cities away.", service: "Hair" },
      { title: "Lashes on a free morning", text: "Lie down on your own bed or sofa. Plan for around two hours for a full set.", service: "Lashes" },
      { title: "A beach hotel weekend", text: "Staying on the Corniche or in Al Zorah? Book a blow-dry or massage in your room.", service: "Massage" },
    ],
    areasHeading: "Areas we visit in Ajman",
    areas: ["Al Nuaimiya", "Al Rashidiya", "Ajman Corniche", "Al Jurf", "Al Rawda", "Al Mowaihat", "Al Zorah", "Emirates City"],
    faqs: [
      { question: "Which times are easiest to book in Ajman?", answer: "Late morning and early afternoon, when the roads from Sharjah are clearer. Evenings are possible with more notice." },
      { question: "Do you colour hair at home?", answer: "Yes. Colour and balayage start from AED 450. Send a photo of your hair in daylight and a photo of the colour you want, so the stylist brings the right products." },
      { question: "What do I need to prepare?", answer: "A chair, a power socket near good light, and a sink you don't mind using for colour. The stylist brings the kit and products." },
    ],
    nearby: ["sharjah", "umm-al-quwain", "dubai"],
  },
  {
    slug: "ras-al-khaimah",
    name: "Ras Al Khaimah",
    hour: 6.6,
    image: "/images/bridal-veil.jpg",
    alt: "Bride with her veil being fixed in place",
    position: "50% 30%",
    title: "Home Salon Ras Al Khaimah | Bridal, Hair & Makeup at Your Hotel",
    description:
      "Bridal hair, makeup, nails and massage in Ras Al Khaimah. We visit resorts and homes in Al Hamra Village, Al Marjan Island, Mina Al Arab and the city. Book ahead on WhatsApp.",
    lead: "For beach weddings, resort stays and homes between the mountains and the sea.",
    heading: "Built around weddings and weekends away",
    body: [
      "Ras Al Khaimah is where many couples in the UAE choose to marry by the sea. Beach light is bright and the air is humid, so hair is set to hold and makeup is applied for daylight and photographs, not for a dark ballroom.",
      "It is a longer journey for our team than Dubai or Sharjah. Bridal bookings work best with two weeks or more of notice, and an early start may mean the stylist travels the evening before. We agree any travel cost with you at the beginning.",
    ],
    moments: [
      { title: "Beach weddings on Al Marjan Island", text: "Bridal hair and makeup in your suite, with time kept for the veil and a touch-up before the ceremony.", service: "Bridal" },
      { title: "Resort weekends in Al Hamra", text: "A massage in your room after the drive, or nails before dinner.", service: "Massage" },
      { title: "After a day on Jebel Jais", text: "A wash, treatment and blow-dry to put right what wind and dust did.", service: "Hair" },
    ],
    areasHeading: "Areas we visit in Ras Al Khaimah",
    areas: ["Al Marjan Island", "Al Hamra Village", "Mina Al Arab", "Al Nakheel", "Khuzam", "Al Dhait", "Al Mairid"],
    faqs: [
      { question: "How far ahead should I book bridal makeup in Ras Al Khaimah?", answer: "Two weeks or more, and earlier for dates between October and April, when most outdoor weddings take place. Bridal hair and makeup each start from AED 1,500." },
      { question: "Can you do a whole bridal party?", answer: "Yes. Tell us how many people, which services and when everyone must be ready. We work out the order and how many artists are needed." },
      { question: "Do you visit resorts?", answer: "Yes. Ask the resort if outside beauty professionals need to be registered at the gate, and send us your booking name and room number." },
    ],
    nearby: ["umm-al-quwain", "fujairah", "ajman"],
  },
  {
    slug: "fujairah",
    name: "Fujairah",
    hour: 5.9,
    image: "/images/gallery-spa-stones.jpg",
    alt: "Hot stones placed along the back during a spa treatment",
    title: "Home Salon Fujairah | Massage, Hair & Beauty at Home or Hotel",
    description:
      "Beauty and massage visits in Fujairah, by appointment. Homes and beach hotels in Fujairah City, Al Aqah, Dibba and Mirbah. Hair, makeup, nails and spa, arranged on WhatsApp.",
    lead: "Planned visits on the east coast, for homes in the city and hotels in Al Aqah and Dibba.",
    heading: "On the other side of the mountains",
    body: [
      "Fujairah is the only emirate with its whole coast on the Gulf of Oman, and the road here crosses the Hajar Mountains. So we treat it as a planned trip, not a quick call-out. Book two to three days ahead and we can usually give you a proper choice of times.",
      "To make the journey worthwhile, people often share a visit. Two friends in Al Aqah can book massages back to back, or a family in the city can put hair, nails and facials into a single afternoon.",
    ],
    moments: [
      { title: "Slow days in Al Aqah", text: "Massage in your hotel room or chalet, after a morning of diving or doing nothing.", service: "Massage" },
      { title: "Family occasions in the city", text: "Hair and makeup for several people in one house, planned as one visit.", service: "Makeup" },
      { title: "A half-day for yourself", text: "Put a spa treatment, a pedicure and a blow-dry together and stay home for all of it.", service: "Spa" },
    ],
    areasHeading: "Areas we visit in Fujairah",
    areas: ["Fujairah City", "Al Faseel", "Sakamkam", "Al Aqah", "Dibba Al Fujairah", "Mirbah", "Qidfa"],
    faqs: [
      { question: "Can I book a same-day visit in Fujairah?", answer: "Rarely. Two to three days of notice is realistic. If your date is flexible, say so, because it gives us more ways to plan the trip." },
      { question: "Will I pay for travel?", answer: "Usually there is a transport charge for Fujairah. We confirm it on WhatsApp with your service price, and sharing a visit with a friend spreads the cost." },
      { question: "Which massages can I book?", answer: "Swedish, deep tissue, aromatherapy, hot stone, Thai and reflexology, from AED 399. Tell us about any injury, pregnancy or health condition before the visit." },
    ],
    nearby: ["ras-al-khaimah", "sharjah"],
  },
  {
    slug: "umm-al-quwain",
    name: "Umm Al Quwain",
    hour: 10.5,
    image: "/images/gallery-nails.jpg",
    alt: "Neutral almond-shaped manicure",
    title: "Home Salon Umm Al Quwain | Nails, Hair & Waxing at Home",
    description:
      "Home beauty appointments in Umm Al Quwain. Nails, hair, waxing, facials and occasion makeup in Al Salamah, Al Raas, Al Ramlah and the Marina. Arrange a visit on WhatsApp.",
    lead: "Nails, hair and waxing at home in a town with few salons open when you need one.",
    heading: "Regular care, on a regular day",
    body: [
      "Umm Al Quwain is quiet, which is the reason many families choose it. It also means fewer salons and shorter hours. A standing appointment works well here: the same day every two or three weeks for nails, brows and waxing.",
      "A visit here can be combined with one in Ajman, the next emirate along the coast. If you can be flexible by an hour or two, it is easier to find you a time.",
    ],
    moments: [
      { title: "Every third Saturday", text: "Manicure, pedicure and brows on repeat. Ask about the monthly packages if you book often.", service: "Nails" },
      { title: "Waxing without a waiting room", text: "Half or full body, at home, with time to rest afterwards.", service: "Waxing" },
      { title: "A lagoon holiday house", text: "Friends staying for the weekend? Book hair and makeup for the group before the evening out.", service: "Makeup" },
    ],
    areasHeading: "Areas we visit in Umm Al Quwain",
    areas: ["Al Salamah", "Al Raas", "Al Ramlah", "Al Raudah", "Umm Al Quwain Marina", "Falaj Al Mualla"],
    faqs: [
      { question: "Can I set up a repeat appointment?", answer: "Yes. Tell us how often and which day suits you. The monthly packages start from AED 1,199 and are made for this." },
      { question: "Do you go inland to Falaj Al Mualla?", answer: "Yes, with notice. It is a longer drive, so send your location pin and we'll confirm the time and any transport charge." },
      { question: "What is the smallest booking?", answer: "You can book a single service. For a short one, such as a brow shape, adding a manicure or asking a neighbour to join makes a visit easier to arrange." },
    ],
    nearby: ["ajman", "ras-al-khaimah", "sharjah"],
  },
  {
    slug: "al-ain",
    name: "Al Ain",
    hour: 15.8,
    image: "/images/white-robe.jpg",
    alt: "Client in a white satin robe with soft brushed waves",
    position: "50% 20%",
    title: "Home Salon Al Ain | Ladies Hair, Makeup & Bridal at Home",
    description:
      "Home salon for ladies in Al Ain. Bridal and occasion makeup, hair, nails, facials and massage in Al Jimi, Al Muwaiji, Al Towayya, Zakhir and Hili. Plan your visit on WhatsApp.",
    lead: "Occasion hair and makeup, and family visits, in the Garden City.",
    heading: "For big family occasions and villa life",
    body: [
      "Al Ain is a city of villas and large families, and bookings here are often for more than one person. A wedding or an engagement can mean a mother, three sisters and an aunt, all due to be ready at the same time.",
      "Al Ain is about an hour and a half from both Abu Dhabi and Dubai, so we plan visits a few days ahead. For a group, send us the list of names and services, and we'll suggest who goes first and how many artists to send.",
    ],
    moments: [
      { title: "Weddings and engagements", text: "Bridal hair and makeup, with the family done in the same house.", service: "Bridal" },
      { title: "Arabic glam", text: "Defined eyes, sculpted skin and hair with volume. Send photos of looks you like.", service: "Makeup" },
      { title: "Hair care for dry inland air", text: "Protein, keratin or a deep conditioning treatment. Keratin starts from AED 650.", service: "Hair" },
    ],
    areasHeading: "Areas we visit in Al Ain",
    areas: ["Al Jimi", "Al Muwaiji", "Al Towayya", "Al Khabisi", "Al Mutarad", "Zakhir", "Hili", "Asharej", "Al Yahar"],
    faqs: [
      { question: "Can you send more than one makeup artist?", answer: "Yes, when the group needs it and we have enough notice. Tell us the number of people and the time you must all be ready." },
      { question: "How much is bridal makeup in Al Ain?", answer: "Bridal makeup starts from AED 1,500, and bridal hair starts from AED 1,500. The Bridal Package starts from AED 2,950. Transport is confirmed separately." },
      { question: "Do you visit Al Ain every day?", answer: "We plan it by booking. Three or more days of notice is best, and about two weeks for weddings." },
    ],
    nearby: ["abu-dhabi", "dubai"],
  },
];

export const getCity = (slug: string) => cities.find((city) => city.slug === slug);

/** "Al Majaz, Sharjah". Dubai areas stay short because the form lists them first. */
export const areaLabel = (city: City, area: string) =>
  city.slug === "dubai" ? area : `${area}, ${city.name}`;
