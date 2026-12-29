import type { MotifName } from "@/components/motifs/motif";

/** The welcome letter. One string per paragraph. */
export const welcomeLetter = [
  "Moving to a new place can be overwhelming. There is a room to find, forms to fill in, a bus route to work out, and a kitchen that does not smell like home yet.",
  "You do not have to solve it all this week. Pick one thing, get it done, then pick the next. Before long you will be the one giving someone else directions.",
  "On the hard days, remember this. There was a time when you did not know you would ever come this far. Look at you. You are here.",
  "You have already done the difficult part, and you will manage the rest. We are glad you are in Glasgow.",
];

/**
 * First steps, linking only to official or charity pages.
 * Checked in December 2026. Check the links and facts again each year.
 */
export const firstSteps: {
  title: string;
  text: string;
  link: string;
  href: string;
  motif: MotifName;
}[] = [
  {
    title: "Find a room",
    text: "Private landlords must be on the Scottish Landlord Register, so look yours up. Be wary of anyone who asks for money before you have seen the room.",
    link: "Search the landlord register",
    href: "https://landlordregistrationscotland.gov.uk/search",
    motif: "lantern",
  },
  {
    title: "Protect your deposit",
    text: "Your landlord has 30 working days from the start of your tenancy to put your deposit in an approved scheme.",
    link: "Read about deposits on mygov.scot",
    href: "https://www.mygov.scot/tenant-deposits/protection",
    motif: "kite",
  },
  {
    title: "Register with a GP",
    text: "Do this before you are ill. You register with a practice near your home.",
    link: "See how to register on NHS inform",
    href: "https://www.nhsinform.scot/care-support-and-rights/nhs-services/doctors/registering-with-a-gp-practice",
    motif: "lotus",
  },
  {
    title: "Get your National Insurance number",
    text: "You need one if you plan to work. Check your eVisa first, as you may already have a number. If not, you can apply online.",
    link: "Check and apply on GOV.UK",
    href: "https://www.gov.uk/apply-national-insurance-number",
    motif: "paisley",
  },
  {
    title: "Learn to get around",
    text: "Plan journeys by bus, train and Subway before you set off.",
    link: "Plan a journey with Traveline Scotland",
    href: "https://www.travelinescotland.com/",
    motif: "kiteBlue",
  },
  {
    title: "Find a taste of home",
    text: "Glasgow has plenty of shops selling Indian groceries. Ask the people you meet at the mandir or your student society where they shop.",
    link: "Or ask us on Instagram",
    href: "https://www.instagram.com/glasgowindiansassociation/",
    motif: "modak",
  },
];

export const mandir = {
  name: "Hindu Mandir Glasgow",
  address: "1 La Belle Place, Glasgow G3 7LH",
  href: "https://hindumandirglasgow.org/",
};

export const studentSocieties = [
  {
    name: "University of Glasgow",
    society: "Glasgow University Indian Society",
    href: "https://www.glasgowunisrc.org/organisation/7228/",
  },
  {
    name: "University of Strathclyde",
    society: "Strathclyde Indian Students' Association",
    href: "https://www.strathunion.com/groups/find-a-society/society/sisa/",
  },
  {
    name: "Glasgow Caledonian University",
    society: "Desi Union Society",
    href: "https://www.gcu.ac.uk/currentstudents/news/desi-union-society-creates-a-positive-community-for-students-from-south-asian-countries",
  },
  {
    name: "University of the West of Scotland",
    society: "UWS Indian Society",
    href: "https://www.uwsunion.org.uk/organisation/14715/",
  },
];

export const citizensAdviceUrl = "https://www.citizensadvice.org.uk/scotland/";
