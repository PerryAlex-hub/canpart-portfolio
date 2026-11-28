export const site = {
  name: "Nwokedi Chidiebere Anthony",
  shortName: "Chidiebere Nwokedi",
  initials: "CN",
  brand: "CANPART",
  role: "Graphic Designer",
  roleLong: "Graphic Designer, Visual Storyteller, Brand Communication",
  email: "chidiebereanthonynwokedi@gmail.com",
  phone: "+234 816 4548 905",
  phoneHref: "+2348164548905",
  linkedin: "https://linkedin.com/in/chidiebere-nwokedi",
  linkedinLabel: "linkedin.com/in/chidiebere-nwokedi",
  url: "https://chidiebere-nwokedi.vercel.app",
  yearsExperience: 6,
  tagline: "Six years building visual systems that hold up everywhere.",
  summary:
    "Graphic designer, six years in. Brand communication, event identity and publication design for digital and print, built as systems rather than one-offs.",
  manifesto: ["Design is the shortest distance between an idea and the person who has to feel it."],
  availability: "Open to freelance and full-time roles",
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/work/", label: "Work" },
  { href: "/about/", label: "Studio" },
  { href: "/contact/", label: "Contact" },
] as const;

export const socials = [
  { label: "LinkedIn", href: site.linkedin, handle: "chidiebere-nwokedi" },
  { label: "Email", href: `mailto:${site.email}`, handle: site.email },
  { label: "Phone", href: `tel:${site.phoneHref}`, handle: site.phone },
] as const;

export const disciplines = [
  "Brand Identity",
  "Event Identity",
  "Social Campaigns",
  "Publication Design",
  "Print & Large Format",
  "Corporate Profiles",
  "Visual Storytelling",
  "Art Direction",
] as const;

export const tools = [
  { name: "Photoshop", note: "Composite and retouch" },
  { name: "Illustrator", note: "Vector and identity" },
  { name: "InDesign", note: "Publication and layout" },
  { name: "CorelDRAW", note: "Print production" },
  { name: "Figma", note: "Digital and handoff" },
  { name: "Canva", note: "Rapid social" },
  { name: "PixelLab", note: "Mobile-first edits" },
] as const;

export const experience = [
  {
    org: "CANPART",
    role: "Graphic Designer, personal brand",
    period: "Jul 2020 to present",
    years: "2020",
    accent: "var(--color-gold)",
    bullets: [
      "Built and run an independent design practice delivering work across digital and print.",
      "Projects span social content, marketing material, brand communication and publication design.",
      "Own every project end to end, from first concept through to the final production file.",
    ],
  },
  {
    org: "Freelance",
    role: "Freelance Graphic Designer",
    period: "Jul 2020 to present",
    years: "2020",
    accent: "var(--color-vermillion)",
    bullets: [
      "Designed for businesses, churches and individual clients across many industries.",
      "Produced social graphics, flyers, posters, banners, company profiles and stationery.",
      "Worked directly with clients to scope the brief, develop concepts and deliver to objective.",
    ],
  },
  {
    org: "Unizik Blockchain Lab",
    role: "Graphic Designer",
    period: "Oct 2024 to Jan 2025",
    years: "2024",
    accent: "var(--color-flame)",
    bullets: [
      "Designed visual content for digital communication, social campaigns and events.",
      "Built graphics that carried the lab's activities and brand message to its audience.",
      "Worked with the team to execute creative projects while holding visual consistency.",
    ],
  },
  {
    org: "Public Health Team, PANS Unizik",
    role: "Design Lead",
    period: "2022",
    years: "2022",
    accent: "var(--color-emerald)",
    bullets: [
      "Led design of communication material for public health awareness and advocacy.",
      "Created graphics that simplified health information and drove campaign reach.",
      "Translated health messaging into clear, accessible, visually appealing content.",
    ],
  },
  {
    org: "Hult Prize Unizik",
    role: "Graphic Lead",
    period: "2021",
    years: "2021",
    accent: "var(--color-sand)",
    bullets: [
      "Led the design team producing material for programmes, events and campaigns.",
      "Oversaw promotional graphics supporting event publicity and brand visibility.",
      "Set creative direction and held consistency across the organisation's communications.",
    ],
  },
] as const;

export const education = [
  {
    school: "Nnamdi Azikiwe University, Awka",
    detail: "Bachelor of Pharmacy (B.Pharm.)",
    period: "Nov 2019 to Mar 2025",
  },
  {
    school: "Akod College",
    detail: "West African Senior School Certificate",
    period: "Jul 2016",
  },
] as const;

export const softSkills = [
  "Communication",
  "Creativity",
  "Critical thinking",
  "Problem solving",
  "Interpersonal",
  "Collaboration",
] as const;

export const languages = [
  { name: "English", level: "Fluent" },
  { name: "Igbo", level: "Native" },
] as const;

export const interests = ["Music", "Learning new languages", "Connecting with people", "Volunteering"] as const;
