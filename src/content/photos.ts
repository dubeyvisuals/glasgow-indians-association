/**
 * Every photo on the site.
 *
 * To add one, put the file in public/assets/photos and add it to "library".
 * To change where a photo appears, edit "photos" below.
 *
 * Check photo consent first. Do not use identifiable children without
 * recorded parental consent.
 */
export type Photo = { src: string; alt: string } | null;

const library = {
  georgeSquare: {
    src: "/assets/photos/george-square.jpg",
    alt: "Glasgow Indians Association members stand on stage before a huge crowd in George Square, between the Indian flag and the Saltire",
  },
  garbaClap: {
    src: "/assets/photos/garba-1.jpg",
    alt: "Women and men in embroidered waistcoats laugh as they dance garba together",
  },
  garbaCrowd: {
    src: "/assets/photos/garba-2.jpg",
    alt: "Hundreds of people in festive clothes fill a sports hall at Garba and Dandiya Night",
  },
  garbaSteps: {
    src: "/assets/photos/garba-3.jpg",
    alt: "Four friends laugh as they learn a garba step together",
  },
  garbaCircle: {
    src: "/assets/photos/garba-4.jpg",
    alt: "Women in Indian and western dress dance in a garba circle",
  },
  dandiyaFilming: {
    src: "/assets/photos/garba-5.jpg",
    alt: "Two women laugh as they try dandiya sticks while a friend films on a phone",
  },
  holiSmoke: {
    src: "/assets/photos/holi-1.jpg",
    alt: "A Holi crowd dances with arms raised under clouds of coloured smoke",
  },
  holiFriends: {
    src: "/assets/photos/holi-3.jpg",
    alt: "Five friends from different backgrounds smile together, covered in Holi colours",
  },
  holiHands: {
    src: "/assets/photos/holi-4.jpg",
    alt: "Six women in headscarves hold out handfuls of bright Holi colours",
  },
  mandirCrowd: {
    src: "/assets/photos/ganpati-2.jpg",
    alt: "A crowd with saffron flags gathers outside Hindu Mandir Glasgow",
  },
  pipers: {
    src: "/assets/photos/ganpati-3.jpg",
    alt: "Scottish pipers play at the Shobha Yatra procession",
  },
  drummers: {
    src: "/assets/photos/ganpati-4.jpg",
    alt: "Drummers in pink and gold waistcoats play in the Shobha Yatra procession",
  },
  flags: {
    src: "/assets/photos/ganpati-5.jpg",
    alt: "A Saltire and saffron flags fly above the Shobha Yatra procession",
  },
  independenceStage: {
    src: "/assets/photos/ind-1.jpg",
    alt: "Men in orange, white and green clap and point under strings of Indian flags",
  },
  independenceWomen: {
    src: "/assets/photos/ind-2.jpg",
    alt: "Women in orange, white and green clap on Independence Day",
  },
  teamJackets: {
    src: "/assets/photos/team-1.jpg",
    alt: "Three Glasgow Indians Association team members smile in matching blue and orange jackets",
  },
  teamFood: {
    src: "/assets/photos/team-2.jpg",
    alt: "Five volunteers smile behind bowls of food they have prepared",
  },
  teamGroup: {
    src: "/assets/photos/team-3.jpg",
    alt: "The Glasgow Indians Association team and guests stand together with drums and saffron scarves",
  },
} satisfies Record<string, Photo>;

export const photos = {
  // Large photos
  hero: library.georgeSquare,
  about: library.teamGroup,
  volunteer: library.teamFood,
  newcomer: library.holiFriends,
  mandir: library.mandirCrowd,
  nextEvent: library.holiHands,

  // What we do page
  culture: library.garbaCrowd,
  support: library.teamFood,
  // Swap for a yoga photo when we have one
  wellbeing: library.garbaCircle,
  equality: library.holiFriends,

  // Home page highlights and the matching events
  ganeshUtsav: library.drummers,
  garba: library.garbaClap,
  holi: library.holiSmoke,
  independenceDay: library.independenceStage,

  // Faded photos behind the coloured cards, all different. The "-card" files
  // are closer crops that keep faces above the text.
  cardCulture: { ...library.garbaSteps, src: "/assets/photos/garba-3-card.jpg" },
  cardSupport: library.teamFood,
  // Swap for a yoga photo when we have one
  cardWellbeing: { ...library.garbaCircle, src: "/assets/photos/garba-4-card.jpg" },
  cardEquality: { ...library.holiFriends, src: "/assets/photos/holi-3-card.jpg" },
  cardCelebrate: library.holiSmoke,
  cardRespect: { ...library.pipers, src: "/assets/photos/ganpati-3-card.jpg" },
  cardInclude: library.garbaClap,
  cardCare: library.independenceWomen,
  cardSeeHow: library.drummers,
  cardFriends: { ...library.holiHands, src: "/assets/photos/holi-4-card.jpg" },
  cardMemories: library.flags,
  cardInstagram: library.dandiyaFilming,
  cardEmail: library.teamJackets,
} satisfies Record<string, Photo>;
