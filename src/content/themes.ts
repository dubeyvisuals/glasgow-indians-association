import { flagshipNames } from "./flagship";
import { photos, type Photo } from "./photos";
import { siteFacts } from "./site-facts";

export type Theme = {
  id: string;
  title: string;
  summary: string;
  body: string;
  listTitle: string;
  items: string[];
  photo: Photo;
  photoLabel: string;
};

export const themes: Theme[] = [
  {
    id: "culture",
    title: "Culture and festivals",
    summary: "Indian festivals, music, dance and dress, shared in Glasgow.",
    body: "We promote Indian cultural heritage through festivals and the arts. Our celebrations keep traditions alive for Indian families and give neighbours of every background a chance to take part. For other festivals, such as Diwali, we work with partners or play a supporting role.",
    listTitle: "Our flagship events",
    items: [...flagshipNames],
    photo: photos.culture,
    photoLabel: "festival performance",
  },
  {
    id: "support",
    title: "Community support",
    summary: "A place to meet people, ask questions and feel at home.",
    body: "Community development is one of our charitable purposes. We want students, families and professionals to find connection and guidance in the city.",
    listTitle: "How we help",
    items: [siteFacts.communitySupport],
    photo: photos.support,
    photoLabel: "community gathering",
  },
  {
    id: "wellbeing",
    title: "Health and wellbeing",
    summary: "Activities that support healthy bodies and minds.",
    body: "Health and wellbeing is one of our stated aims. Being active together is also a good way to meet people.",
    listTitle: "What we take part in",
    items: ["International Day of Yoga"],
    photo: photos.wellbeing,
    photoLabel: "yoga session",
  },
  {
    id: "equality",
    title: "Equality and cohesion",
    summary: "Working for race equality and stronger links between communities.",
    body: "We aim to promote equality and diversity, address race equality and hate crime, and build understanding between Glasgow's communities.",
    listTitle: "Where we have been involved",
    items: ["Community involvement around the Glasgow 2026 Commonwealth Games"],
    photo: photos.equality,
    photoLabel: "community partnership",
  },
];
