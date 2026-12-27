import type {
  Certification,
  Education,
  Experience,
  Faq,
  ImageData,
  Post,
  Profile,
  Project,
  RichText,
  Service,
  SiteSettings,
  Skill,
} from "./types";

/* ------------------------------------------------------------------ helpers */

const BLUR =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHZpZXdCb3g9JzAgMCA4IDUnPjxyZWN0IHdpZHRoPSc4JyBoZWlnaHQ9JzUnIGZpbGw9JyMxNjE2MjAnLz48L3N2Zz4=";

const img = (id: string, alt: string, w = 1600): ImageData => ({
  url: `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`,
  alt,
  lqip: BLUR,
});

let keyCounter = 0;
const k = () => `k${(keyCounter++).toString(36)}`;

/** Tiny portable-text builder: "## " → h2, "- " → bullet, else paragraph. */
export function pt(...lines: string[]): RichText {
  return lines.map((line) => {
    const isH2 = line.startsWith("## ");
    const isBullet = line.startsWith("- ");
    const text = isH2 ? line.slice(3) : isBullet ? line.slice(2) : line;
    return {
      _type: "block",
      _key: k(),
      style: isH2 ? "h2" : "normal",
      markDefs: [],
      ...(isBullet ? { listItem: "bullet" as const, level: 1 } : {}),
      children: [{ _type: "span", _key: k(), text, marks: [] }],
    };
  });
}

export const DEFAULT_BLUR = BLUR;
export const SAMPLE_RESUME_URL = "/hari-prasath-resume.pdf";

/* ------------------------------------------------------------------ singletons */

export const fallbackSettings: SiteSettings = {
  siteTitle: "Hari Prasath — Full Stack Developer",
  seoDescription:
    "Portfolio of Hari Prasath, a full stack developer in Chennai building POS, ecommerce and ERP software with Vue.js, React, Node.js and Express.",
  ogImage: null,
  accentColor: null,
  secondaryColor: null,
  enable3D: true,
  heroTechIcons: [
    { name: "Vue.js", preset: "vue", image: null },
    { name: "React", preset: "react", image: null },
    { name: "JavaScript", preset: "javascript", image: null },
    { name: "Node.js", preset: "nodejs", image: null },
    { name: "Express.js", preset: "express", image: null },
    { name: "MongoDB", preset: "mongodb", image: null },
  ],
  heroBackgrounds: [
    { url: "/hero/code-closeup.webp", alt: "Close-up of code on a laptop screen", lqip: BLUR },
    {
      url: "/hero/developer-night.webp",
      alt: "Developer coding at night with two monitors",
      lqip: BLUR,
    },
    {
      url: "/hero/laptop-night.webp",
      alt: "Laptop with code in a dark room lit by a lamp",
      lqip: BLUR,
    },
  ],
  heroBackgroundInterval: 2,
  showFaq: true,
  showPattern: true,
  showBlog: false,
  showServices: true,
  availableForWork: true,
};

export const fallbackProfile: Profile = {
  fullName: "Hari Prasath",
  role: "Full Stack Developer",
  rotatingRoles: ["Full Stack Developer", "Frontend Developer", "MERN Stack Developer"],
  tagline: "I build POS, ecommerce and ERP software with Vue.js, React and Node.js.",
  shortBio:
    "I'm a full stack developer in Chennai, working at Bytize Technology Solutions on PosBytz, a cloud-based ERP platform for retail and restaurants. I build POS desktop apps, ecommerce storefronts and admin panels.",
  longBio: pt(
    "I studied Mechatronics Engineering at Sri Krishna College of Engineering and Technology, Coimbatore, and trained as a MERN full stack developer along the way. I started my career building responsive websites at Corporate Web Solutions.",
    "Today I work with cross-functional teams on features across POS, Ecommerce, Inventory Management, Accounting, CRM, and HR & Payroll.",
  ),
  profileImage: null,
  location: "Chennai, India",
  timezone: "Asia/Kolkata",
  email: "haridev0506@gmail.com",
  phone: "+91 78268 75783",
  resumeUrl: SAMPLE_RESUME_URL,
  socialLinks: [
    { platform: "github", url: "https://github.com/PrasathhHARI" },
    { platform: "email", url: "mailto:haridev0506@gmail.com" },
  ],
  aboutStats: [
    { label: "Years experience", value: 3, suffix: "+" },
    { label: "Companies", value: 2, suffix: "" },
    { label: "ERP modules", value: 6, suffix: "" },
    { label: "Certifications", value: 3, suffix: "" },
  ],
  journey: [
    {
      year: "2019",
      title: "Started Mechatronics Engineering",
      description: "Sri Krishna College of Engineering and Technology, Coimbatore.",
      icon: "graduation",
    },
    {
      year: "2022",
      title: "Trained as a MERN developer",
      description: "Completed Full Stack Developer training at LIVEWIRE.",
      icon: "award",
    },
    {
      year: "2023",
      title: "Graduated and started as a Frontend Developer",
      description: "Built responsive websites and web apps at Corporate Web Solutions.",
      icon: "code",
    },
    {
      year: "2024",
      title: "Full Stack Developer at Bytize",
      description: "Joined the team building the PosBytz retail and restaurant ERP platform.",
      icon: "briefcase",
    },
  ],
};

/* ------------------------------------------------------------------ collections */

const skill = (
  i: number,
  name: string,
  category: Skill["category"],
  icon: Skill["icon"],
  level: number,
  logo: Skill["logo"] = null,
): Skill => ({ _id: `skill-${i}`, name, category, icon, logo, level, order: i });

// Levels are estimates: 4 = used at work, 3 = listed on the resume, 2 = basics.
export const fallbackSkills: Skill[] = [
  skill(1, "Vue.js", "Frontend", "code", 4, "vue"),
  skill(2, "Node.js", "Backend", "server", 4, "nodejs"),
  skill(3, "JavaScript", "Frontend", "braces", 4, "javascript"),
  skill(4, "React.js", "Frontend", "code", 4, "react"),
  skill(5, "Express.js", "Backend", "server", 4, "express"),
  skill(6, "HTML", "Frontend", "layout", 4, "html"),
  skill(7, "CSS", "Frontend", "palette", 4, "css"),
  skill(8, "Bootstrap", "Frontend", "layout", 4),
  skill(9, "jQuery", "Frontend", "code", 4),
  skill(10, "Electron.js", "Frontend", "monitor", 4),
  skill(11, "Pug", "Frontend", "layout", 4),
  skill(12, "PHP", "Backend", "server", 4),
  skill(13, "TypeScript", "Frontend", "braces", 3, "typescript"),
  skill(14, "Redux", "Frontend", "layers", 3, "redux"),
  skill(15, "MongoDB", "Backend", "database", 3, "mongodb"),
  skill(16, "Mongoose", "Backend", "database", 3),
  skill(17, "RESTful APIs", "Backend", "globe", 3),
  skill(18, "Laravel", "Backend", "server", 3),
  skill(19, "MySQL", "Backend", "database", 2, "mysql"),
  skill(20, "C", "Other", "terminal", 3),
  skill(21, "Git", "Tools", "git", 3, "git"),
  skill(22, "GitHub", "Tools", "git", 3, "github"),
  skill(23, "Jira", "Tools", "folder", 3),
  skill(24, "Postman", "Tools", "zap", 3),
  skill(25, "Visual Studio", "Tools", "code", 3),
  skill(26, "Sublime Text", "Tools", "pen", 3),
];

export const fallbackExperiences: Experience[] = [
  {
    _id: "exp-1",
    company: "Bytize Technology Solutions",
    companyLogo: null,
    role: "Full Stack Developer",
    employmentType: "",
    location: "Chennai, India",
    startDate: "2024-01-01",
    endDate: null,
    isCurrent: true,
    description: pt(
      "- Developed and maintained POS Windows applications using Vue.js, Electron.js, Vue-Bootstrap, Node.js, Express.js and PHP.",
      "- Built and enhanced ecommerce storefronts using Vue.js, Node.js and Bootstrap.",
      "- Worked on admin panel development using Pug, jQuery and Bootstrap to manage dynamic data operations.",
      "- Collaborated with cross-functional teams on features across the PosBytz ERP platform.",
    ),
    techUsed: ["Vue.js", "Electron.js", "Node.js", "Express.js", "PHP", "Bootstrap"],
    metrics: [],
    projects: [
      {
        title: "POS Windows Applications",
        description:
          "Point-of-sale desktop applications for PosBytz, a cloud-based ERP for retail and restaurants.",
        highlights: [
          "Developed and maintained POS applications for Windows.",
          "Built the desktop apps with Vue.js, Electron.js and Vue-Bootstrap.",
          "Worked on the server side with Node.js, Express.js and PHP.",
        ],
        techUsed: ["Vue.js", "Electron.js", "Vue-Bootstrap", "Node.js", "Express.js", "PHP"],
        metrics: [],
      },
      {
        title: "Ecommerce Storefronts",
        description: "Online storefronts for businesses on the PosBytz platform.",
        highlights: [
          "Built new storefronts and enhanced existing ones.",
          "Delivered responsive, user-friendly interfaces.",
        ],
        techUsed: ["Vue.js", "Node.js", "Bootstrap"],
        metrics: [],
      },
      {
        title: "Admin Panel & ERP Modules",
        description:
          "Admin panel for managing dynamic data operations, plus features across the wider ERP platform.",
        highlights: [
          "Developed admin panel features with Pug, jQuery and Bootstrap.",
          "Worked across POS, Ecommerce, Inventory Management, Accounting, CRM, and HR & Payroll.",
          "Collaborated closely with cross-functional teams to implement features.",
        ],
        techUsed: ["Pug", "jQuery", "Bootstrap"],
        metrics: [],
      },
    ],
    order: 1,
  },
  {
    _id: "exp-2",
    company: "Corporate Web Solutions",
    companyLogo: null,
    role: "Frontend Developer",
    employmentType: "",
    location: "",
    startDate: "2023-08-01",
    endDate: "2023-12-31",
    isCurrent: false,
    description: pt(
      "- Developed responsive websites using HTML, CSS, JavaScript, Bootstrap and jQuery.",
      "- Built dynamic user interfaces and web applications using React.js and Node.js.",
    ),
    techUsed: ["HTML", "CSS", "JavaScript", "Bootstrap", "jQuery", "React.js", "Node.js"],
    metrics: [],
    projects: [
      {
        title: "Websites & Web Applications",
        description:
          "Front-end work for a company offering web design, web development and digital marketing.",
        highlights: [
          "Developed responsive websites using HTML, CSS, JavaScript, Bootstrap and jQuery.",
          "Built dynamic user interfaces and web applications using React.js and Node.js.",
        ],
        techUsed: ["HTML", "CSS", "JavaScript", "Bootstrap", "jQuery", "React.js", "Node.js"],
        metrics: [],
      },
    ],
    order: 2,
  },
];

export const fallbackProjects: Project[] = [
  {
    _id: "project-1",
    title: "Expense Tracker",
    slug: "expense-tracker",
    shortDescription:
      "A MERN app for tracking income and expenses, with interactive charts and Excel export.",
    coverImage: img("photo-1460925895917-afdab827c52f", "Laptop showing financial charts"),
    gallery: [],
    category: "Web App",
    techStack: ["React.js", "Node.js", "MongoDB", "Express.js", "Chart.js"],
    liveUrl: null,
    githubUrl: null,
    featured: true,
    isOwnProject: false,
    tagline: "Full-stack personal finance app",
    highlights: [
      "Implemented secure user authentication with JWT.",
      "Added interactive charts using Chart.js.",
      "Enabled export of financial data to Excel.",
    ],
    icon: "chart",
    problem: "",
    solution: "",
    results: "",
    body: pt(
      "## Features",
      "- Secure user authentication with JWT",
      "- Income and expense tracking",
      "- Interactive charts built with Chart.js",
      "- Financial data export in Excel format",
      "- Clean, mobile-responsive UI backed by efficient APIs",
    ),
    order: 1,
    publishedAt: null,
  },
  {
    _id: "project-2",
    title: "Online Ecommerce Website",
    slug: "online-ecommerce-website",
    shortDescription:
      "A responsive food ecommerce website with front end, back end and product management.",
    coverImage: img("photo-1556742049-0cfed4f6a45d", "Online shopping checkout"),
    gallery: [],
    category: "E-commerce",
    techStack: ["HTML", "Bootstrap", "JavaScript", "Express.js", "Node.js"],
    liveUrl: null,
    githubUrl: null,
    featured: true,
    isOwnProject: false,
    tagline: "Food-based online store",
    highlights: [
      "Developed both the front end and back end.",
      "Built a responsive interface with Bootstrap.",
      "Implemented efficient product management.",
    ],
    icon: "cart",
    problem: "",
    solution: "",
    results: "",
    body: pt(
      "## Features",
      "- Responsive storefront for food products",
      "- Front end built with HTML, Bootstrap and JavaScript",
      "- Back end built with Node.js and Express.js",
      "- Efficient product management",
    ),
    order: 2,
    publishedAt: null,
  },
];

export const fallbackServices: Service[] = [
  {
    _id: "service-1",
    title: "Full Stack Web Apps",
    description:
      "Web applications built with React.js or Vue.js on the front end and Node.js, Express.js and MongoDB on the back end.",
    icon: "code",
    order: 1,
  },
  {
    _id: "service-2",
    title: "Ecommerce Storefronts",
    description: "Responsive, user-friendly online stores with product management.",
    icon: "cart",
    order: 2,
  },
  {
    _id: "service-3",
    title: "POS & Admin Panels",
    description:
      "Windows desktop apps with Electron.js and Vue.js, and admin panels for managing business data.",
    icon: "monitor",
    order: 3,
  },
];

export const fallbackEducation: Education[] = [
  {
    _id: "education-1",
    institution: "Sri Krishna College of Engineering and Technology, Coimbatore",
    degree: "Bachelor's degree",
    field: "Mechatronics Engineering",
    startYear: 2019,
    endYear: 2023,
    grade: "8.21 CGPA",
    description: null,
  },
];

// Only the year is shown on the site; the resume gives no month for the 2023 courses.
export const fallbackCertifications: Certification[] = [
  {
    _id: "cert-1",
    name: "Full Stack Developer (MERN)",
    issuer: "LIVEWIRE",
    date: "2022-12-01",
    credentialUrl: null,
    badgeImage: null,
  },
  {
    _id: "cert-2",
    name: "The Ultimate React Course",
    issuer: "Udemy",
    date: "2023-06-01",
    credentialUrl: null,
    badgeImage: null,
  },
  {
    _id: "cert-3",
    name: "Communication Skills Certification",
    issuer: "TCS iQN",
    date: "2023-06-01",
    credentialUrl: null,
    badgeImage: null,
  },
];

/** No default posts. Write some in the Studio, then turn on “Show blog” in Site Settings. */
export const fallbackPosts: Post[] = [];

export const fallbackFaqs: Faq[] = [
  {
    _id: "faq-1",
    question: "What do you work on right now?",
    answer:
      "I'm a full stack developer at Bytize Technology Solutions in Chennai, building POS apps, ecommerce storefronts and admin panels for the PosBytz ERP platform.",
    order: 1,
  },
  {
    _id: "faq-2",
    question: "Which tech stack do you use?",
    answer:
      "Mostly Vue.js, React.js, Node.js and Express.js. I also work with Electron.js, PHP, MongoDB, Bootstrap and jQuery.",
    order: 2,
  },
  {
    _id: "faq-3",
    question: "Do you work on both front end and back end?",
    answer:
      "Yes. I build user interfaces as well as the APIs behind them, for web and Windows desktop applications.",
    order: 3,
  },
  {
    _id: "faq-4",
    question: "How can I contact you?",
    answer: "Use the contact form below, or email me at haridev0506@gmail.com.",
    order: 4,
  },
];
