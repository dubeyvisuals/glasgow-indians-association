/**
 * Organisations and groups that support GIA's events, with money or in other
 * ways. They appear on the Community Champions page in this order.
 *
 * To add one:
 * 1. Put its logo in public/assets/champions (PNG, JPG or WebP).
 * 2. Copy an entry below and fill it in. Leave out links it does not have.
 */
export type Champion = {
  name: string;
  /** For example "/assets/champions/name.png". Null shows a placeholder. */
  logo: string | null;
  /** One or two sentences on who they are and how they help. */
  description: string;
  links: {
    platform: "Instagram" | "Facebook" | "LinkedIn" | "YouTube" | "X" | "Website";
    href: string;
  }[];
};

export const champions: Champion[] = [
  {
    name: "Madhras Dosa",
    logo: "/assets/champions/madhras-dosa.jpg",
    description:
      "A South Indian restaurant in Glasgow, serving dosas, biryanis and curries.",
    links: [
      { platform: "Instagram", href: "https://www.instagram.com/madhrasdosa/" },
    ],
  },
  {
    name: "Green Gates Cafe",
    logo: "/assets/champions/green-gates.png",
    description:
      "An Indian restaurant in Glasgow's Merchant City, serving home-style dishes from North and South India.",
    links: [
      { platform: "Instagram", href: "https://www.instagram.com/greengates.glasgow/" },
    ],
  },
];
