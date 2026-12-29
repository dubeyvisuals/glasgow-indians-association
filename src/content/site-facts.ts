/**
 * Every fact about GIA that appears on the site lives here.
 *
 * To fill in a missing fact, replace pending("...") with the real value in
 * quotes. Example: email: "hello@example.org",
 *
 * Until then the site shows a clearly marked [TO CONFIRM] label.
 */
const PENDING_PREFIX = "[TO CONFIRM";

export function pending(label: string): string {
  return `${PENDING_PREFIX}: ${label}]`;
}

export function isPending(value: string): boolean {
  return value.startsWith(PENDING_PREFIX);
}

export const siteFacts = {
  name: "Glasgow Indians Association",
  shortName: "GIA",
  tagline: {
    latin: "Bharat ke bahar, Bharat ka nirmaan",
    devanagari: "भारत के बाहर, भारत का निर्माण",
    english: "Building India, outside India",
  },
  legalForm: "Scottish Charitable Incorporated Organisation (SCIO)",
  charityNumber: "SC053488",
  charityRegistered: "9 July 2024",
  charityRegisterUrl:
    "https://www.oscr.org.uk/about-charities/search-the-register/charity-details?number=SC053488",
  purposes: [
    "Community development",
    "Arts, heritage, culture or science",
    "Equality and diversity",
  ],
  social: {
    instagram: "https://www.instagram.com/glasgowindiansassociation/",
    youtube: "https://www.youtube.com/@glasgowindiansassociation",
    telegram: "https://t.me/+p_syPtpBydg3NDdk",
    x: "https://x.com/glasgowindians",
    facebook: "https://www.facebook.com/GlasgowIndians",
  },
  /** Photo albums live on Facebook, not on this site. */
  galleryUrl: "https://www.facebook.com/GlasgowIndians/photos_albums",
  contact: {
    /** GIA has no phone number or postal address to publish. */
    email: "glasgowindians2010@gmail.com",
  },
  foundingStory: pending("founding story"),
  committee: pending("committee names and roles"),
  attendance: pending("attendance figures"),
  communitySupport: "Pointing newcomers to the services and people who can help",
  donations: {
    provider: pending("donation provider link"),
    giftAid: pending("Gift Aid registration"),
  },
  safeguardingContact: pending("safeguarding contact"),
};

/** Returns the path of every fact still waiting for confirmation. */
export function listPending(value: unknown = siteFacts, path = ""): string[] {
  if (typeof value === "string") return isPending(value) ? [path] : [];
  if (value === null || typeof value !== "object") return [];
  return Object.entries(value).flatMap(([key, child]) =>
    listPending(child, path ? `${path}.${key}` : key),
  );
}
