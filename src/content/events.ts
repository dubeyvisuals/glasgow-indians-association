import type { MotifName } from "@/components/motifs/motif";
import { photos, type Photo } from "./photos";

/**
 * Everything on the Events page, plus the "Our next event" ticket on the home
 * page. The developer team edits this file by hand.
 *
 * When an event is over, replace nextEvent with the following one, or set it
 * to null. Both pages then say that the next event will be announced.
 */
export type NextEvent = {
  name: string;
  motif: MotifName;
  photo: Photo;
  summary: string;
  when: string;
  whenNote: string;
  where: string;
  whereNote: string;
  price: string;
  priceNote: string;
};

export const nextEvent = {
  name: "Holi 2027",
  motif: "splash",
  photo: photos.nextEvent,
  summary:
    "Throw colours, dance and eat with us at Glasgow's outdoor festival of colours.",
  when: "The weekend after Holi, 27 to 28 March 2027",
  whenNote: "We will confirm the day and time on Instagram.",
  where: "Usually at Kent ground, Glasgow",
  whereNote: "We will confirm the venue when we launch the event.",
  price: "Free entry",
  priceNote: "Food carts and stalls sell snacks, colours and other items.",
} as NextEvent | null;

export const flagshipEvents: {
  name: string;
  /** Name of the matching entry in festival-calendar.ts. */
  festival: string;
  text: string;
  motif: MotifName;
  photo: Photo;
}[] = [
  {
    name: "Holi",
    festival: "Holi",
    text: "The festival of colours, celebrated outdoors with music, dancing and food carts.",
    motif: "splash",
    photo: photos.holi,
  },
  {
    name: "Independence Day",
    festival: "Independence Day",
    text: "We come together to mark India's independence in 1947.",
    motif: "kite",
    photo: photos.independenceDay,
  },
  {
    name: "Ganpati Utsav and Shobha Yatra",
    festival: "Ganesh Utsav and Shobha Yatra",
    text: "We celebrate Lord Ganesha, then carry the festival through Glasgow in a colourful procession.",
    motif: "modak",
    photo: photos.ganeshUtsav,
  },
  {
    name: "Garba and Dandiya Nights",
    festival: "Navratri Garba",
    text: "Navratri evenings of dancing in circles and with dandiya sticks.",
    motif: "dandiya",
    photo: photos.garba,
  },
];

export const collaborations: {
  name: string;
  festival: string;
  motif: MotifName;
}[] = [
  { name: "Diwali", festival: "Diwali", motif: "diya" },
  {
    name: "International Day of Yoga",
    festival: "International Day of Yoga",
    motif: "lotus",
  },
];

export const eventQuestions: { question: string; answer: string }[] = [
  {
    question: "Who can come?",
    answer:
      "Everyone. You do not need to be Indian or know anything about the festival. People of every race and background are welcome, so bring your Scottish friends and neighbours along.",
  },
  {
    question: "Where are events held?",
    answer:
      "The venue can change from year to year. We announce it when we launch each event, so check our Instagram before you travel.",
  },
  {
    question: "Where can I park?",
    answer:
      "Parking depends on the venue. Once the venue is announced, check what is available nearby before you set off.",
  },
  {
    question: "What should I wear?",
    answer:
      "Indian clothes are welcome but not required. For Holi, wear old clothes and shoes, because the colours can stain.",
  },
  {
    question: "What if I have access needs?",
    answer:
      "Message us on Instagram before the event, tell us what you need and we will let you know what the venue offers.",
  },
];
