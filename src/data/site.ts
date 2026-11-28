export const site = {
  name: "Nwokedi Chidiebere Anthony",
  shortName: "Chidiebere Nwokedi",
  initials: "CN",
  brand: "CANPART",
  role: "Graphic Designer",
  roleLong: "Graphic Designer · Visual Storyteller · Brand Communication",
  location: "Akure, Nigeria",
  locationLong: "Akure, Nigeria — working with clients worldwide",
  email: "chidiebereanthonynwokedi@gmail.com",
  phone: "+234 816 4548 905",
  phoneHref: "+2348164548905",
  linkedin: "https://linkedin.com/in/chidiebere-nwokedi",
  linkedinLabel: "linkedin.com/in/chidiebere-nwokedi",
  url: "https://chidiebere-nwokedi.vercel.app",
  yearsExperience: 6,
  tagline: "Six years turning ideas into visual systems that move people.",
  summary:
    "Creative and experienced graphic designer with over six years of practical experience developing visually compelling design for digital and print media. Skilled in visual storytelling, brand communication and content design — social media graphics, marketing material, corporate profiles, brand identities and publication design.",
  manifesto: [
    "Design is not decoration. It is the shortest distance between an idea and the person who needs to feel it.",
    "I build visual systems — colour, type, rhythm and hierarchy working as one — so a brand still sounds like itself on a 1080px square, a conference backdrop or a printed jotter cover.",
  ],
  availability: "Open to freelance and full-time roles",
} as const;

export const navLinks = [
  { href: "/", label: "Index" },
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
  { name: "Photoshop", note: "Composite & retouch" },
  { name: "Illustrator", note: "Vector & identity" },
  { name: "InDesign", note: "Publication & layout" },
  { name: "CorelDRAW", note: "Print production" },
  { name: "Figma", note: "Digital & handoff" },
  { name: "Canva", note: "Rapid social" },
  { name: "PixelLab", note: "Mobile-first edits" },
] as const;

export const experience = [
  {
    org: "CANPART",
    role: "Graphic Designer — personal brand",
    period: "Jul 2020 — Present",
    years: "2020→",
    accent: "var(--color-cyan)",
    bullets: [
      "Established and maintained an independent graphic design brand delivering creative solutions across digital and print media.",
      "Developed diverse projects spanning social media content, marketing material, brand communication and publication design.",
      "Managed projects end to end — concept development through final delivery — holding quality, originality and detail.",
    ],
  },
  {
    org: "Freelance",
    role: "Freelance Graphic Designer",
    period: "Jul 2020 — Present",
    years: "2020→",
    accent: "var(--color-amber)",
    bullets: [
      "Designed creative visual material for businesses, churches and individual clients across many industries.",
      "Produced social graphics, promotional material, flyers, posters, banners, company profiles and business stationery.",
      "Created product advertisements and print material tailored to each client's communication and branding needs.",
      "Worked directly with clients to scope requirements, develop concepts and deliver work aligned to their objectives.",
    ],
  },
  {
    org: "Unizik Blockchain Lab",
    role: "Graphic Designer",
    period: "Oct 2024 — Jan 2025",
    years: "2024",
    accent: "var(--color-azure)",
    bullets: [
      "Designed engaging visual content for digital communication, social campaigns and organisational activities.",
      "Developed graphics that communicated the lab's activities, initiatives and brand messages effectively.",
      "Collaborated with the team to conceptualise and execute creative projects while maintaining visual consistency.",
    ],
  },
  {
    org: "Public Health Team, PANS Unizik",
    role: "Design Lead",
    period: "2022",
    years: "2022",
    accent: "var(--color-emerald)",
    bullets: [
      "Led design and development of visual communication material for public health awareness and advocacy.",
      "Created informative, engaging graphics that simplified health information and promoted campaigns.",
      "Collaborated with team members to translate health messages into clear, accessible, visually appealing content.",
    ],
  },
  {
    org: "Hult Prize Unizik",
    role: "Graphic Lead",
    period: "2021",
    years: "2021",
    accent: "var(--color-vermillion)",
    bullets: [
      "Led the graphic design team developing visual material for programmes, events and promotional campaigns.",
      "Oversaw promotional graphics and communication material supporting event publicity and brand visibility.",
      "Provided creative direction and ensured consistency across the organisation's visual communications.",
    ],
  },
] as const;

export const education = [
  {
    school: "Nnamdi Azikiwe University, Awka",
    detail: "Bachelor of Pharmacy (B.Pharm.)",
    period: "Nov 2019 — Mar 2025",
    place: "Anambra, Nigeria",
  },
  {
    school: "Akod College",
    detail: "West African Senior School Certificate",
    period: "Jul 2016",
    place: "Lagos, Nigeria",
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
