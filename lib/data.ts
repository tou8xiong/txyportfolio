export const PROFILE = {
  name: "Xiong",
  shortName: "Xiong",
  title: "Web & Mobile Application Developer",
  location: "Vientiane Capital, Laos",
  email: "touxhk@gmail.com",
  phone: "+856 20 7829 2260",
  cvHref: "/Xiong-CV.pdf",
  summary:
    "Web and mobile developer graduating in 2027 with an IT diploma, with no classes now and looking for a full-time junior full-stack or frontend role, remote. I build complete products: a dental clinic management system in Lao and English, a productivity app, and client websites and apps for a digital agency. Focused on practical, user-friendly software that solves real problems for the people who use it.",
  motto: "Tech is my passion · Building is my drive · Growth is my goal.",
  highlights: [
    { value: "Flutter", label: "Mobile apps" },
    { value: "Next.js", label: "Web apps" },
    { value: "TypeScript", label: "Language" },
  ],
} as const;

export const NAV_LINKS = [
  { label: "Home", targetId: "homesection" },
  { label: "Projects", targetId: "projectsection" },
  { label: "Education", targetId: "education" },
  { label: "Skills", targetId: "skills" },
] as const;

export const SOCIAL_LINKS = [
  { href: "https://github.com/tou8xiong", label: "GitHub", icon: "github" as const },
  { href: "https://github.com/Xiongguyyang", label: "Work GitHub", icon: "github" as const },
  { href: "https://www.linkedin.com/in/xiong-yang-a509033b2", label: "LinkedIn", icon: "linkedin" as const },
  { href: "https://www.facebook.com/share/1Fmimk9RSG/", label: "Facebook", icon: "facebook" as const },
  { href: `mailto:${PROFILE.email}`, label: "Email", icon: "mail" as const },
];

export const SKILLS_DATA = [
  { title: "Frontend", items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"] },
  { title: "Mobile", items: ["Flutter", "Dart", "React Native", "Expo"] },
  { title: "Design", items: ["Graphic Design", "UX-UI Design"] },
  {
    title: "Backend & Tools",
    items: ["Node.js", "Express.js", "REST API", "SQL", "Prisma", "Firebase", "Docker", "Git", "GitHub"],
  },
  { title: "Languages", items: ["Lao (native)", "English (intermediate)"] },
];

export const EDUCATION_DATA = [
  {
    degree: "Diploma in Information Technology",
    school: "Comcenter College",
    place: "Vientiane Capital, Laos",
    period: "Oct 2024 – Present (expected 2027)",
    current: true,
  },
  {
    degree: "High School Certificate",
    school: "Ladhoung High School",
    place: "Xiengkhouang Province, Laos",
    period: "2013 – 2024",
    current: false,
  },
];

export const TRAINING_DATA = [
  { title: "Full-Stack Development Course", provider: "KADA – Korea Asian Digital Academy", period: "Sep – Nov 2025" },
  { title: "Skills for Work", provider: "SOS School", period: "Aug – Sep 2025" },
];

export const EXPERIENCE_DATA = [
  {
    role: "App Developer & Website Developer",
    company: "Comet Digital Agency",
    period: "Feb 2026 – Present",
    type: "Part-time",
    place: "Development Team, Vientiane Capital",
    link: "https://comet.la/",
    images: [
      "/experience-images/comet-digital/image1.jpg",
      "/experience-images/comet-digital/image2.jpg",
    ],
    points: [
      "Build mobile applications with Flutter and websites with TypeScript, React and Next.js.",
      "Work on client projects including task management apps, productivity tools and custom web solutions.",
      "Completed the agency's Incubator Programme (Jan – Apr 2026).",
    ],
    tags: ["Flutter", "Dart", "TypeScript", "React", "Next.js"],
  },
  {
    role: "Customer Service & Delivery Staff",
    company: "Sokthavy Supermarket",
    period: "Oct 2024 – Jul 2025",
    type: "Part-time",
    place: "Vientiane Center Store, Vientiane Capital",
    link: "https://share.google/vijV4IbUcI0CkAQrT",
    images: [],
    points: [
      "Handled customer service, stock management and daily store operations.",
      "Developed communication and time management skills in a fast-paced retail environment.",
    ],
    tags: ["Customer Service", "Stock Management", "Communication"],
  },
  {
    role: "Rugby Coach",
    company: "Lao Rugby Federation",
    period: "Jan 2023 – Jul 2024",
    type: "Volunteer",
    place: "Xiengkhouang Province",
    link: "https://www.laorugby.com/",
    images: [],
    points: [
      "Led training sessions and coached players in team skills, strategy and sportsmanship.",
      "Taught communication, teamwork and sports health; supported player discipline and growth.",
    ],
    tags: ["Coaching", "Leadership", "Team Management", "Sports"],
  },
];

export type Project = {
  id: string;
  name: string;
  kind: "Personal project" | "Client project";
  summary: string;
  href: string;
  images: string[];
  features: string[];
  tech: string[];
};

export const PERSONAL_PROJECTS: Project[] = [
  {
    id: "careloop",
    name: "Careloop",
    kind: "Personal project",
    summary:
      "A dental clinic management system built for clinics in Laos. Patients book visits and follow their treatment plan; clinics run appointments, records, billing and reports in one place, in Lao and English.",
    href: "https://www.careloop.click/",
    images: [
      "/projects/careloop/careloop-1.jpg",
      "/projects/careloop/careloop-2.jpg",
      "/projects/careloop/careloop-3.jpg",
      "/projects/careloop/careloop-4.jpg",
    ],
    features: [
      "Online booking and a patient portal for visits, bills and prescriptions",
      "Dental chart, examinations and treatment plans with estimated costs",
      "Appointments, patients, billing, inventory, staff and reports for clinics",
      "Role-based access with an audit trail, in Lao and English",
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "NestJS", "Prisma", "PostgreSQL", "Firebase Auth", "Docker"],
  },
  {
    id: "key-features",
    name: "Todolife",
    kind: "Personal project",
    summary: "A productivity web app for tasks, notes, study tracking and PDF tools in one place.",
    href: "https://github.com/tou8xiong/Todolife",
    images: Array.from({ length: 10 }, (_, i) => `/image8/image${i}.png`),
    features: [
      "Task management with priority, type and deadline",
      "AI productivity assistant for task help and suggestions",
      "Productivity dashboard with study stats, Pomodoro timer and weekly progress",
      "Notes and ideas with a rich text editor",
      "In-browser PDF annotation and image background removal",
      "Firebase authentication with login and signup",
    ],
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Firebase Auth", "Supabase", "Redis"],
  },
];

export const CLIENT_PROJECTS: Project[] = [
  {
    id: "alpvengers",
    name: "Alpvengers",
    kind: "Client project",
    summary: "Connected outdoor championships: gamified courses, challenges, rankings and local rewards in one app.",
    href: "https://alpvengers.com",
    images: [],
    features: [],
    tech: [],
  },
  {
    id: "tag-wizard",
    name: "Tag Wizard",
    kind: "Client project",
    summary: "AI-powered asset tagging app: one photo of a nameplate and the data is captured for EPA and AIM Act compliance.",
    href: "https://tagwizard.ai",
    images: [],
    features: [],
    tech: [],
  },
];
