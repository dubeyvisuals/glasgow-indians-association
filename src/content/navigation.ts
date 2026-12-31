import { siteFacts } from "./site-facts";

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "What We Do", href: "/what-we-do" },
  { label: "Events", href: "/events" },
  { label: "Highlights", href: "/highlights" },
  { label: "Community Champions", href: "/community-champions" },
  { label: "Gallery", href: siteFacts.galleryUrl },
  { label: "New to Glasgow", href: "/new-to-glasgow" },
  { label: "Get Involved", href: "/get-involved" },
  { label: "Contact", href: "/contact" },
];

export const donateLink: NavItem = { label: "Donate", href: "/donate" };

export const policyNav: NavItem[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Cookies", href: "/cookies" },
  { label: "Accessibility", href: "/accessibility" },
  { label: "Safeguarding", href: "/safeguarding" },
  { label: "Photo consent", href: "/photo-consent" },
];
