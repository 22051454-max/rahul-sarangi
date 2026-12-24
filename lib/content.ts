// All list-style site content lives here. Edit this file to update the site.

export const LINKEDIN_URL = "https://www.linkedin.com/in/rahul-sarangi-36b719189";
export const YOUTUBE_URL = "https://www.youtube.com/watch?v=FdcAGhhiuGU";

export const VIDEO_SRC = "/assets/rahul-conversation.mp4";
// Short silent clip for the small hero thumbnail, so phones don't load the full video
export const VIDEO_PREVIEW_SRC = "/assets/rahul-preview.mp4";
export const VIDEO_POSTER = "/assets/video-poster.jpg";

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Now", href: "#now" },
  { label: "Watch", href: "#watch" },
  { label: "Experience", href: "#experience" },
  { label: "Awards", href: "#awards" },
  { label: "Roots", href: "#roots" },
  { label: "Contact", href: "#contact" },
];

export const menuLinks = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Now", href: "#now" },
  { label: "Career", href: "#experience" },
  { label: "Awards", href: "#awards" },
  { label: "Contact", href: "#contact" },
];

export const brands = [
  "Disney+ Hotstar", "MX Player", "The Viral Fever", "Colors TV", "MTV Asia",
  "Indian Idol", "KBC", "Got Talent", "Amazing Race", "Cricket World Cup 2011",
  "IPL", "Greymatter Entertainment", "Mugafi",
];

export const roles = [
  {
    label: "Since Jan 2024",
    title: "Politician & Social Entrepreneur",
    description:
      "Working on public life and social enterprise in East Singhbhum, Jharkhand, alongside independent media consulting.",
  },
  {
    label: "Mugafi · Since Jan 2025",
    title: "Business & Growth Consultant",
    description: "Consulting on growth, revenue and content strategies.",
  },
  {
    label: "Investor",
    title: "Angel Investor & VC LP",
    description:
      "An active angel investor and a limited partner in a venture capital fund, backing early stage founders.",
  },
];

export const videoTopics = [
  "Short form", "Scripted", "Unscripted", "LIVE Sports", "Regional content", "Creator economy",
];

export type Job = {
  period: string;
  title: string;
  company: string;
  detail: string;
  points: string[];
  defaultOpen?: boolean;
};

export const jobs: Job[] = [
  {
    period: "2025 to now",
    title: "Business and Growth Consultant",
    company: "Mugafi",
    detail: "Self-employed",
    points: [
      "Consulting on growth, revenue and content strategies.",
    ],
  },
  {
    period: "2024 to now",
    title: "Politician, Social Entrepreneur & Media Consultant",
    company: "Self-employed",
    detail: "Jharkhand",
    points: [
      "Focused on politics and social entrepreneurship in East Singhbhum, Jharkhand.",
      "Independent media consulting for content businesses.",
    ],
  },
  {
    period: "2021 to 2023",
    title: "Vice President, Head of Short Form & New Content Initiatives",
    company: "Disney+ Hotstar",
    detail: "Maharashtra, India · 2 yrs 8 mos",
    points: [
      "Headed short form and new content initiatives for one of India's largest streaming platforms.",
    ],
  },
  {
    period: "2020 to 2021",
    title: "Vice President & Head, New Business",
    company: "MX Player",
    detail: "10 mos",
    points: [
      "Led new business for the platform.",
    ],
  },
  {
    period: "2018 to 2020",
    title: "Global Head for Content & Business Development",
    company: "The Viral Fever",
    detail: "2 yrs",
    defaultOpen: true,
    points: [
      "Established and managed new content verticals at TVF including short-form influencer, regional language (Tamil, Telugu and Malayalam) and non-fiction, managing end-to-end content operations, IP development, marketing and monetization.",
      "Delivered 4x revenue growth across new content verticals over 24 months.",
      "Managed creator and talent relations for content acquisition for the new verticals.",
      "Managed content distribution partnerships across a host of distribution platforms.",
      "Assisted TVF leadership in overall strategy including content strategy, business strategy and fund raising.",
    ],
  },
  {
    period: "2011 to 2018",
    title: "Founder & Director",
    company: "Greymatter Entertainment",
    detail: "Mumbai · 7 yrs 1 mo",
    points: [
      "Created 2 large format IPs licensed in 10+ countries, the only Indian creator to achieve this feat.",
      "Managed a multimillion-dollar P&L.",
      "Produced large scale formats across scripted, unscripted and sports.",
      "Led all content operations and production across multiple countries.",
    ],
  },
  {
    period: "2009 to 2011",
    title: "Creative Director",
    company: "Freelance / Contract",
    detail: "India & overseas",
    points: [
      "Director, Producer and Creative Director on Indian Idol, KBC, Got Talent, Fame Academy and Amazing Race.",
      "Worked on Roger Waters' Asia Tour, Shakira's World Tour, horse racing, Cricket World Cup 2011 and IPL (HBS).",
      "LIVE sports for IMG, TEN Sports, Channel 4, SABC, VTV, marathons in Asia and Miditech–Turner.",
    ],
  },
  {
    period: "2008 to 2009",
    title: "Launch Team",
    company: "Colors TV",
    detail: "Mumbai · 9 mos",
    points: [
      "Part of the launch team for Colors, assisting in distribution, network programming strategy for scripted and unscripted shows, marketing and every other aspect of a major GEC channel launch.",
    ],
  },
  {
    period: "2006 to 2008",
    title: "Senior Supervising Producer",
    company: "MTV Asia",
    detail: "Singapore & India",
    points: [
      "Worked in India and Singapore in the content and brand solutions team.",
    ],
  },
  {
    period: "2004 to 2006",
    title: "Freelance Associate Producer",
    company: "Various",
    detail: "Mumbai",
    points: [
      "Assistant director on commercial films with Kundan Shah and multiple 'making of' films.",
      "Maya, a Bollywood update show on Star Plus, and the drama series Kashmir (Gul Panag's debut) with Contiloe Films.",
      "India's first Lakme Fashion Week with Synergy and IMG India.",
    ],
  },
];

export const awards = [
  { title: "Content Leader of the Year", detail: "ICL · 2019" },
  { title: "Content Professional of the Year", detail: "CMO Asia · 2019" },
  { title: "Asian Academy Award", detail: "2018" },
  { title: "Asian Television Award", detail: "2018" },
  { title: "Indian Telly Award", detail: "2018" },
  { title: "National Award, Best Picture", detail: "Vietnam · 2016" },
];

export const family = [
  { relation: "Father", name: "Late Dijen Kumar Sarangi", note: "Advocate, popularly known as Kunnu Sarangi" },
  { relation: "Grandfather", name: "Late Tarapada Sarangi" },
  { relation: "Uncle", name: "Dr. Dinesh Sarangi", note: "Former Health Minister, Jharkhand" },
  { relation: "Cousin", name: "Kunal Sarangi", note: "Former MLA, Baharagora" },
  { relation: "Granduncle", name: "Late Rudrapratap Sarangi", note: "Politician" },
];

export const contactTopics = [
  "Constituency & public matters",
  "Media & content consulting",
  "Investment & startups",
  "Speaking & press",
  "Something else",
];
