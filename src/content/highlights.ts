import { mandir } from "./new-to-glasgow";

/**
 * Stories on the Highlights page, newest first. The home page moves through all
 * of them. To add a story, copy an entry, give it a new slug and put its photos in
 * public/assets/photos.
 */
export type Highlight = {
  /** The end of the web address: /highlights/slug */
  slug: string;
  title: string;
  date: string;
  summary: string;
  /** Null shows a drawing of kites until there is a photo. */
  cover: {
    src: string;
    alt: string;
    /** Which part to keep when the photo is cropped, for example "50% 0%". */
    position?: string;
    /** Who took the photo, if it is not ours. */
    credit?: string;
  } | null;
  /** A short silent video that plays over the cover, from public/assets/video. */
  clip?: string;
  /** Key numbers, shown large under the story. */
  stats?: { value: string; label: string }[];
  /** Buttons under the story. The first one stands out most. */
  links: { href: string; label: string; note?: string }[];
  body: string[];
  photos: { src: string; alt: string }[];
};

const photo = (file: string, alt: string) => ({
  src: `/assets/photos/${file}.jpg`,
  alt,
});

export const highlights: [Highlight, ...Highlight[]] = [
  {
    slug: "ganesh-utsav-shobha-yatra-2026",
    title: "Our 10th annual Ganpati Utsav and Shobha Yatra",
    date: "19 September 2026",
    summary:
      "Glasgow Indians Association filled the streets of Glasgow with drums, dancing and saffron flags for Lord Ganesha.",
    cover: photo(
      "ganpati-4",
      "Drummers in pink and gold waistcoats play in the Shobha Yatra procession",
    ),
    // Made from our photos. Replace the file with a clip from the film when we have it.
    clip: "/assets/video/shobha-yatra-2026.mp4",
    links: [
      {
        href: "https://www.instagram.com/p/Ddjf-vboY8D/",
        label: "Watch the mini movie on Instagram",
        note: "Film by @svdxind",
      },
      { href: mandir.href, label: "Visit Hindu Mandir Glasgow" },
    ],
    body: [
      "On 19 September 2026, Glasgow Indians Association celebrated its 10th annual Ganpati Utsav and Shobha Yatra, in association with Hindu Mandir Glasgow.",
      "The Shobha Yatra is a procession in honour of Lord Ganesha. Drummers in pink and gold led the beat, dancers filled the road, and saffron flags flew beside the Saltire.",
      "Scottish pipers played too, so the sound of the bagpipes met the sound of the dhol on Glasgow's streets.",
      "Thank you to everyone who drummed, danced, volunteered or stopped to join in. Ganpati Bappa Morya!",
    ],
    photos: [
      photo(
        "ganpati-2",
        "A crowd with saffron flags gathers outside Hindu Mandir Glasgow",
      ),
      photo("ganpati-3", "Scottish pipers play at the Shobha Yatra procession"),
      photo(
        "ganpati-5",
        "A Saltire and saffron flags fly above the Shobha Yatra procession",
      ),
    ],
  },
  {
    slug: "bageshwar-dham-sarkar-in-glasgow",
    title: "Bageshwar Dham Sarkar visits Glasgow",
    date: "9 September 2026",
    links: [{ href: mandir.href, label: "Visit Hindu Mandir Glasgow" }],
    summary:
      "Glasgow Indians Association and Hindu Mandir Glasgow came together to host Bageshwar Dham Sarkar in the city.",
    cover: photo(
      "bageshwar-dham-3",
      "A full hall of people sits facing the stage beside the mandir's decorated shrines",
    ),
    body: [
      "Glasgow Indians Association and Hindu Mandir Glasgow worked together to bring Bageshwar Dham Sarkar to the city, and the community came out in force to see him.",
      "Bageshwar Dham Sarkar is the name many people use for Dhirendra Krishna Shastri, who leads Bageshwar Dham, a Hindu pilgrimage site in Madhya Pradesh, India.",
      "The hall was packed. Families and friends sat side by side on the floor in front of a stage hung with marigolds, listening, clapping and raising their hands together.",
      "Thank you to everyone who came, and to everyone who helped make it happen.",
    ],
    photos: [
      photo(
        "bageshwar-dham-4",
        "Bageshwar Dham Sarkar raises both arms on a marigold-covered stage as people in the crowd raise their hands",
      ),
      photo(
        "bageshwar-dham-1",
        "Bageshwar Dham Sarkar speaks from the stage to a packed hall",
      ),
      photo(
        "bageshwar-dham-5",
        "Bageshwar Dham Sarkar greets people with folded hands",
      ),
      photo(
        "bageshwar-dham-2",
        "Hundreds of people fill the mandir's main hall",
      ),
    ],
  },
  {
    slug: "scotblood-blood-donation-drive",
    title: "68 people give blood for Scotland",
    date: "Indian Independence Day week, August 2026",
    summary:
      "Glasgow Indians Association marked Indian Independence Day with a six-day blood donation drive, run with Scotblood.",
    cover: photo(
      "blood-donation-1",
      "Four people hold up a red Give Blood T-shirt at the Scottish National Blood Transfusion Service, one with an Indian flag in hand",
    ),
    stats: [
      { value: "80", label: "people signed up" },
      { value: "68", label: "people gave blood" },
      { value: "470 ml", label: "given by each donor" },
      { value: "6 days", label: "of donating" },
    ],
    links: [
      { href: "https://www.scotblood.co.uk/", label: "Give blood with Scotblood" },
    ],
    body: [
      "For Indian Independence Day week in August 2026, Glasgow Indians Association wanted to give something back to the people of Scotland. We teamed up with Scotblood for a special blood donation drive.",
      "Over six days, 80 people signed up and 68 gave blood. At 470 ml each, that is about 32 litres.",
      "Thank you to every donor, and to the Scotblood team who looked after them.",
    ],
    photos: [],
  },
  {
    slug: "glasgow-2026-commonwealth-games",
    title: "Cheering for India at Glasgow 2026",
    date: "July and August 2026",
    summary:
      "When the Commonwealth Games came to the city, Glasgow Indians Association gave out tickets and Team India supporter merchandise with the Consulate General of India, Edinburgh.",
    cover: {
      ...photo(
        "cwg-1",
        "Five supporters in blue Cheer4Bharat shirts shout and wave Indian flags in the stands at the Commonwealth Games",
      ),
      position: "50% 0%",
      credit: "Royal Challengers Bengaluru",
    },
    links: [
      {
        href: "https://www.instagram.com/p/DbH2YA1sXnt/",
        label: "Watch the video on Instagram",
      },
      {
        href: "https://www.glasgow2026.com/news/4550234/kites-fly-in-glasgow-city-centre-as-commonwealth-sport-look-ahead-to-amdavad-2030-centenary-games",
        label: "Read about the kites on glasgow2026.com",
      },
    ],
    body: [
      "In summer 2026 the Commonwealth Games came to our home city. Glasgow Indians Association worked with the Consulate General of India, Edinburgh, taking responsibility for ticket distribution.",
      "We also gave spectators special Commonwealth Games merchandise from the Sports Authority of India, so they could go to the Games ready to support our players.",
      "We backed the Consulate's Cheer for Bharat campaign, which called on the community to come together and support India's athletes.",
      "On 30 July, Glasgow 2026 reported that 30 children from Glasgow Indians Association had flown kites with Scottish and Indian flags along John Street. They were looking ahead to the next Games, in Amdavad, India, in 2030.",
      "Thank you to everyone who helped, and to everyone who came out to cheer.",
    ],
    photos: [],
  },
];
