// Lumio sample data. Copy to src/data/courses.ts.
// All names, numbers, reviews and prices are fictional demo content. Prices are in USD.

export type Category =
  | "Development" | "Data Science" | "Design" | "AI" | "Business" | "Marketing" | "Photography" | "Personal growth";
export type Level = "Beginner" | "Intermediate" | "All levels";
export type Motif = "grid" | "dots" | "lines" | "rings";
export type Badge = "Bestseller" | "Top rated" | "New" | null;

export type Instructor = {
  id: string; name: string; initials: string; title: string; location: string; since: number;
  avatarBg: string; avatarFg: string; bio: string[]; skills: string[];
  students: number; reviews: number; rating: number;
};

export type Course = {
  id: string; slug: string; title: string; subtitle: string;
  /** Short title printed on the generated cover */
  coverTitle: string; coverBg: string; coverFg: string; motif: Motif; glyph: string;
  instructorId: string; category: Category; level: Level;
  rating: number; ratingCount: number; students: number;
  hours: number; lectures: number; price: number; originalPrice: number; badge: Badge;
  updated: string; language: string; subtitles: string[];
  learn: string[];
};

export const instructors: Instructor[] = [
  { id: "daniel-okafor", name: "Daniel Okafor", initials: "DO", title: "Senior front-end engineer and teacher", location: "Lagos, Nigeria", since: 2021,
    avatarBg: "#e0e7ff", avatarFg: "#3730a3", students: 135824, reviews: 20625, rating: 4.8,
    skills: ["React", "TypeScript", "Next.js", "Node.js", "Testing", "Web performance"],
    bio: ["I’ve been building web apps for twelve years, mostly for fintech and logistics companies in Lagos and London, where I led front-end teams of up to ten engineers. I started teaching because I kept seeing smart developers stuck between tutorials and real jobs.",
      "My courses are built around projects that look like the work you’ll actually do: messy data, real APIs, tests, and deployment. I answer questions in the Q&A most days and update every course when the tools change."] },
  { id: "priya-raman", name: "Priya Raman", initials: "PR", title: "Data scientist", location: "Bengaluru, India", since: 2020, avatarBg: "#ccfbf1", avatarFg: "#115e59", students: 178511, reviews: 27287, rating: 4.7, skills: ["Python", "SQL", "Pandas", "scikit-learn"], bio: [] },
  { id: "aiko-tanaka", name: "Aiko Tanaka", initials: "AT", title: "Product designer", location: "Osaka, Japan", since: 2022, avatarBg: "#ffe4d6", avatarFg: "#9a3412", students: 38402, reviews: 6045, rating: 4.9, skills: ["Figma", "UI design"], bio: [] },
  { id: "marcus-hale", name: "Marcus Hale", initials: "MH", title: "AI engineer", location: "Toronto, Canada", since: 2024, avatarBg: "#ede9fe", avatarFg: "#5b21b6", students: 14960, reviews: 2114, rating: 4.8, skills: ["LangGraph", "Python"], bio: [] },
  { id: "sofia-alvarez", name: "Sofia Alvarez", initials: "SA", title: "Growth marketer", location: "Madrid, Spain", since: 2021, avatarBg: "#fef3c7", avatarFg: "#92400e", students: 52317, reviews: 7860, rating: 4.6, skills: ["SEO", "Ads"], bio: [] },
  { id: "elena-petrova", name: "Elena Petrova", initials: "EP", title: "Corporate finance lead", location: "Sofia, Bulgaria", since: 2021, avatarBg: "#d1fae5", avatarFg: "#065f46", students: 33091, reviews: 5402, rating: 4.7, skills: ["Excel", "Valuation"], bio: [] },
  { id: "lucas-meyer", name: "Lucas Meyer", initials: "LM", title: "Photographer", location: "Berlin, Germany", since: 2020, avatarBg: "#fce7f3", avatarFg: "#9d174d", students: 47560, reviews: 8221, rating: 4.8, skills: ["Photography", "Lightroom"], bio: [] },
  { id: "kwame-mensah", name: "Kwame Mensah", initials: "KM", title: "Speaker coach", location: "Accra, Ghana", since: 2022, avatarBg: "#ffe4e6", avatarFg: "#9f1239", students: 24118, reviews: 3760, rating: 4.6, skills: ["Public speaking"], bio: [] },
];

const subs = ["English", "Spanish", "Hindi"];

export const courses: Course[] = [
  { id: "react", slug: "react-typescript-real-world-apps", title: "React & TypeScript: Build Real-World Apps", subtitle: "Go from React basics to shipping five production apps with TypeScript, TanStack Query, testing and deployment, in one practical course.",
    coverTitle: "React + TS", coverBg: "#1e1b4b", coverFg: "#c7d2fe", motif: "grid", glyph: "</>", instructorId: "daniel-okafor", category: "Development", level: "All levels",
    rating: 4.8, ratingCount: 12480, students: 86214, hours: 38.5, lectures: 312, price: 14.99, originalPrice: 89.99, badge: "Bestseller", updated: "November 2026", language: "English", subtitles: subs,
    learn: ["Build five complete apps with React 19 and TypeScript", "Write reusable, fully typed components and hooks", "Fetch, cache and update server data with TanStack Query", "Handle routing, forms and validation like a pro", "Test components with Vitest and Testing Library", "Structure a codebase the way real teams do", "Make apps fast, accessible and responsive", "Deploy to Vercel with CI on every push"] },
  { id: "python", slug: "python-data-analysis", title: "Python for Data Analysis: Pandas, NumPy & Matplotlib", subtitle: "Clean, analyse and chart real data with Python.", coverTitle: "Python for Data", coverBg: "#115e59", coverFg: "#ccfbf1", motif: "dots", glyph: "Py", instructorId: "priya-raman", category: "Data Science", level: "Beginner",
    rating: 4.7, ratingCount: 9312, students: 61880, hours: 27, lectures: 204, price: 12.99, originalPrice: 74.99, badge: "Bestseller", updated: "October 2026", language: "English", subtitles: subs,
    learn: ["Clean and reshape messy data with Pandas", "Answer real questions with grouping and joins", "Make clear charts with Matplotlib and Seaborn"] },
  { id: "ui", slug: "ui-design-fundamentals-figma", title: "UI Design Fundamentals: From Wireframe to Figma Prototype", subtitle: "Layout, type, colour and prototyping in Figma.", coverTitle: "UI Design in Figma", coverBg: "#fbd5c4", coverFg: "#7c2d12", motif: "rings", glyph: "Aa", instructorId: "aiko-tanaka", category: "Design", level: "Beginner",
    rating: 4.9, ratingCount: 6045, students: 38402, hours: 19, lectures: 146, price: 16.99, originalPrice: 84.99, badge: "Top rated", updated: "November 2026", language: "English", subtitles: subs,
    learn: ["Layout, type and colour rules that make UI look right", "Auto layout, components and variants in Figma", "Turn a design into a clickable prototype"] },
  { id: "agents", slug: "ai-agents-langgraph-python", title: "Build AI Agents with LangGraph and Python", subtitle: "Design, build and deploy agents with tools, memory and human approval.", coverTitle: "AI Agents with LangGraph", coverBg: "#4f46e5", coverFg: "#e0e7ff", motif: "lines", glyph: "AI", instructorId: "marcus-hale", category: "AI", level: "Intermediate",
    rating: 4.8, ratingCount: 2114, students: 14960, hours: 16.5, lectures: 118, price: 19.99, originalPrice: 99.99, badge: "New", updated: "December 2026", language: "English", subtitles: subs,
    learn: ["Design agents as graphs with state and tools", "Add memory, retrieval and human approval steps", "Deploy an agent behind a simple API"] },
  { id: "marketing", slug: "digital-marketing-strategy", title: "Digital Marketing Strategy: SEO, Ads & Email", subtitle: "Plan and run a full-funnel marketing strategy.", coverTitle: "Digital Marketing", coverBg: "#fde68a", coverFg: "#78350f", motif: "dots", glyph: "%", instructorId: "sofia-alvarez", category: "Marketing", level: "All levels",
    rating: 4.6, ratingCount: 7860, students: 52317, hours: 22, lectures: 167, price: 13.99, originalPrice: 79.99, badge: null, updated: "September 2026", language: "English", subtitles: subs,
    learn: ["Plan a full-funnel marketing strategy", "Run search and social ads on a small budget", "Write email campaigns that people open"] },
  { id: "finance", slug: "financial-modeling-valuation-excel", title: "Financial Modeling & Valuation in Excel", subtitle: "Build models and value companies in Excel.", coverTitle: "Financial Modeling", coverBg: "#064e3b", coverFg: "#a7f3d0", motif: "grid", glyph: "$", instructorId: "elena-petrova", category: "Business", level: "Intermediate",
    rating: 4.7, ratingCount: 5402, students: 33091, hours: 24, lectures: 189, price: 17.99, originalPrice: 94.99, badge: "Bestseller", updated: "August 2026", language: "English", subtitles: subs,
    learn: ["Build a three-statement model from scratch", "Value a company with DCF and comparables", "Present results with clean charts"] },
  { id: "node", slug: "node-express-secure-rest-apis", title: "Node.js & Express: Build Secure REST APIs", subtitle: "Design, secure and deploy REST APIs.", coverTitle: "Node.js APIs", coverBg: "#111827", coverFg: "#86efac", motif: "lines", glyph: "{ }", instructorId: "daniel-okafor", category: "Development", level: "Intermediate",
    rating: 4.7, ratingCount: 4930, students: 29770, hours: 21, lectures: 158, price: 14.99, originalPrice: 84.99, badge: null, updated: "October 2026", language: "English", subtitles: subs,
    learn: ["Design clean REST endpoints with Express", "Add auth, validation and rate limiting", "Connect PostgreSQL and deploy"] },
  { id: "photo", slug: "photography-masterclass", title: "Photography Masterclass: From Auto to Manual", subtitle: "Shoot in manual and edit in Lightroom.", coverTitle: "Photography", coverBg: "#3b0764", coverFg: "#f5d0fe", motif: "rings", glyph: "f/2", instructorId: "lucas-meyer", category: "Photography", level: "Beginner",
    rating: 4.8, ratingCount: 8221, students: 47560, hours: 14, lectures: 96, price: 11.99, originalPrice: 69.99, badge: null, updated: "July 2026", language: "English", subtitles: subs,
    learn: ["Shoot in manual with confidence", "Light portraits, food and landscapes", "Edit photos quickly in Lightroom"] },
  { id: "sql", slug: "sql-for-beginners", title: "SQL for Beginners: Query Real Databases", subtitle: "Write real SQL against a real database.", coverTitle: "SQL Basics", coverBg: "#dbeafe", coverFg: "#1e3a8a", motif: "grid", glyph: "SQL", instructorId: "priya-raman", category: "Data Science", level: "Beginner",
    rating: 4.7, ratingCount: 11093, students: 72405, hours: 11, lectures: 88, price: 10.99, originalPrice: 59.99, badge: "Bestseller", updated: "November 2026", language: "English", subtitles: subs,
    learn: ["Write SELECT, JOIN and GROUP BY queries", "Answer business questions with SQL", "Practise on a real e-commerce database"] },
  { id: "speaking", slug: "public-speaking-confidence", title: "Public Speaking: Present with Confidence", subtitle: "Structure and deliver talks people remember.", coverTitle: "Public Speaking", coverBg: "#fecdd3", coverFg: "#881337", motif: "rings", glyph: "“ ”", instructorId: "kwame-mensah", category: "Personal growth", level: "All levels",
    rating: 4.6, ratingCount: 3760, students: 24118, hours: 8, lectures: 54, price: 11.99, originalPrice: 64.99, badge: null, updated: "June 2026", language: "English", subtitles: subs,
    learn: ["Structure a talk people remember", "Handle nerves and tough questions", "Use slides that support you, not distract"] },
  { id: "next", slug: "nextjs-15-complete-guide", title: "Next.js 15: The Complete Developer Guide", subtitle: "Build and deploy a full-stack SaaS with Next.js.", coverTitle: "Next.js 15", coverBg: "#0a0a0a", coverFg: "#e5e5e5", motif: "dots", glyph: "N", instructorId: "daniel-okafor", category: "Development", level: "Intermediate",
    rating: 4.8, ratingCount: 3215, students: 19840, hours: 29, lectures: 221, price: 15.99, originalPrice: 89.99, badge: "New", updated: "December 2026", language: "English", subtitles: subs,
    learn: ["Server components, routing and data fetching", "Auth, payments and a database", "Deploy a full SaaS starter"] },
  { id: "ml", slug: "machine-learning-scikit-learn", title: "Machine Learning A–Z with scikit-learn", subtitle: "Train, evaluate and ship ML models.", coverTitle: "Machine Learning", coverBg: "#ede9fe", coverFg: "#4c1d95", motif: "dots", glyph: "ML", instructorId: "priya-raman", category: "Data Science", level: "Intermediate",
    rating: 4.6, ratingCount: 6882, students: 44226, hours: 31, lectures: 236, price: 16.99, originalPrice: 94.99, badge: null, updated: "September 2026", language: "English", subtitles: subs,
    learn: ["Train and evaluate regression and classification models", "Pick features and avoid overfitting", "Ship a model as a small web app"] },
];

/** Curriculum for the featured course (react). Other courses reuse it in the demo. */
export type Lecture = { title: string; length: string; preview?: boolean; kind: "video" | "article" };
export type Section = { title: string; lectures: number; length: string; items: Lecture[] };
export const curriculum: Section[] = [
  { title: "Getting started", lectures: 6, length: "42min", items: [
    { title: "Welcome and what you’ll build", length: "3:12", preview: true, kind: "video" }, { title: "Setting up Vite, VS Code and Node", length: "8:40", preview: true, kind: "video" },
    { title: "How this course works", length: "4:05", kind: "video" }, { title: "Course resources and code", length: "2 pages", kind: "article" }] },
  { title: "React fundamentals", lectures: 28, length: "3h 46min", items: [
    { title: "Components and JSX", length: "12:20", preview: true, kind: "video" }, { title: "Props and composition", length: "14:02", kind: "video" },
    { title: "useState and events", length: "16:35", kind: "video" }, { title: "Challenge: a product card", length: "18:10", kind: "video" }] },
  { title: "TypeScript for React developers", lectures: 24, length: "3h 12min", items: [{ title: "Typing props and state", length: "15:44", kind: "video" }, { title: "Generics in components", length: "13:28", kind: "video" }] },
  { title: "Project 1: Task manager", lectures: 31, length: "4h 05min", items: [] },
  { title: "State, context and TanStack Query", lectures: 27, length: "3h 38min", items: [] },
  { title: "Project 2: Markets dashboard", lectures: 34, length: "4h 20min", items: [] },
  { title: "Routing, forms and validation", lectures: 22, length: "2h 51min", items: [] },
  { title: "Testing with Vitest and Testing Library", lectures: 19, length: "2h 24min", items: [] },
];
export const curriculumSummary = "12 sections · 312 lectures · 38h 32m total length";

export const ratingDistribution = [ { stars: 5, pct: 71 }, { stars: 4, pct: 21 }, { stars: 3, pct: 6 }, { stars: 2, pct: 1 }, { stars: 1, pct: 1 } ];

export type Review = { name: string; initials: string; bg: string; fg: string; when: string; rating: number; text: string };
export const reviews: Review[] = [
  { name: "Ravi K.", initials: "RK", bg: "#fef3c7", fg: "#92400e", when: "2 weeks ago", rating: 5, text: "Finally a course that shows how real projects are structured. The TanStack Query section alone was worth it, and Daniel answers questions fast." },
  { name: "Hannah M.", initials: "HM", bg: "#fce7f3", fg: "#9d174d", when: "1 month ago", rating: 5, text: "Clear pace, great projects. I liked that every challenge has a full solution video, so I never got stuck for long." },
  { name: "Tomás R.", initials: "TR", bg: "#dbeafe", fg: "#1e3a8a", when: "1 month ago", rating: 5, text: "Coming from Angular, the TypeScript parts made React click for me. The testing section is better than most dedicated testing courses." },
  { name: "Aisha B.", initials: "AB", bg: "#d1fae5", fg: "#065f46", when: "2 months ago", rating: 4, text: "I used the booking app and the dashboard in my portfolio and got two interviews. Would love even more on accessibility." },
];

/** Course player Q&A (shared by every course in the demo, like the curriculum and reviews) */
export type Question = { name: string; initials: string; bg: string; fg: string; title: string; body: string; lecture: number; when: string; replies: string; votes: number };
export const questions: Question[] = [
  { name: "Maya P.", initials: "MP", bg: "#e0e7ff", fg: "#3730a3", title: "Why does my count only go up by one when I click fast?", body: "I call setCount(count + 1) twice in the handler but it only adds one.", lecture: 13, when: "2 days ago", replies: "Instructor answered", votes: 48 },
  { name: "James L.", initials: "JL", bg: "#fef3c7", fg: "#92400e", title: "Should step be a prop or state here?", body: "It never changes inside the component, so I think prop, but not sure.", lecture: 13, when: "5 days ago", replies: "3 replies", votes: 21 },
  { name: "Anil K.", initials: "AK", bg: "#d1fae5", fg: "#065f46", title: "TypeScript error on the default value", body: "Getting “Type undefined is not assignable” when I remove the default.", lecture: 13, when: "1 week ago", replies: "6 replies", votes: 12 },
];

/** "What students say about …" on instructor profiles (only Daniel has dedicated quotes in the demo) */
export type InstructorQuote = { text: string; name: string; course: string; initials: string; bg: string; fg: string };
export const instructorQuotes: Record<string, InstructorQuote[]> = {
  "daniel-okafor": [
    { text: "He explains the why, not just the how. I finally understand when to reach for context and when not to.", name: "Grace O.", course: "React & TypeScript", initials: "GO", bg: "#fce7f3", fg: "#9d174d" },
    { text: "The API course is the most practical backend course I’ve taken. Auth and rate limiting finally make sense.", name: "Sanjay M.", course: "Node.js & Express", initials: "SM", bg: "#dbeafe", fg: "#1e3a8a" },
    { text: "Answered my question within a day with a code sample. That alone is worth the price.", name: "Lea W.", course: "Next.js 15", initials: "LW", bg: "#d1fae5", fg: "#065f46" },
  ],
};

export const categories: { name: string; filter: Category; count: number; glyph: string; bg: string; fg: string }[] = [
  { name: "Development", filter: "Development", count: 3240, glyph: "</>", bg: "#eef0ff", fg: "#4338ca" },
  { name: "Data Science", filter: "Data Science", count: 1860, glyph: "Py", bg: "#e3f6f3", fg: "#0f766e" },
  { name: "Design", filter: "Design", count: 1420, glyph: "Aa", bg: "#fdeee7", fg: "#c2410c" },
  { name: "AI & Machine Learning", filter: "AI", count: 680, glyph: "AI", bg: "#f1ecfe", fg: "#6d28d9" },
  { name: "Business", filter: "Business", count: 2130, glyph: "$", bg: "#e5f6ee", fg: "#047857" },
  { name: "Marketing", filter: "Marketing", count: 1210, glyph: "%", bg: "#fdf3d6", fg: "#a15c07" },
  { name: "Photography", filter: "Photography", count: 740, glyph: "f/2", bg: "#fce8f3", fg: "#be185d" },
  { name: "Personal growth", filter: "Personal growth", count: 1050, glyph: "“ ”", bg: "#fde8ee", fg: "#be123c" },
];

export const careerPaths = [
  { name: "Front-end Developer", description: "From HTML basics to shipping React and Next.js apps.", skills: ["React", "TypeScript", "Next.js"], courses: 6, hours: 128, tag: "Most popular", featured: true, glyph: "</>" },
  { name: "Data Analyst", description: "Python, SQL and the charts that turn data into decisions.", skills: ["Python", "SQL", "Pandas"], courses: 5, hours: 84, tag: "In demand", featured: false, glyph: "Py" },
  { name: "AI Engineer", description: "Machine learning foundations, then agents with LangGraph.", skills: ["scikit-learn", "LangGraph", "Python"], courses: 4, hours: 66, tag: "New", featured: false, glyph: "AI" },
];

export const testimonials = [
  { text: "The React course was the first one I actually finished. The projects were close enough to real work that I used two of them in my interviews.", name: "Nethmi Silva", role: "Front-end developer", initials: "NS", bg: "#e0e7ff", fg: "#3730a3" },
  { text: "Priya explains Pandas like a colleague sitting next to you. I automated a weekly report at work in my second week.", name: "Omar Haddad", role: "Operations analyst", initials: "OH", bg: "#ccfbf1", fg: "#115e59" },
  { text: "Clear, short lessons and honest feedback in the Q&A. I moved from graphic design into UI work six months later.", name: "Julia Novak", role: "Product designer", initials: "JN", bg: "#ffe4d6", fg: "#9a3412" },
];

/** Signed-in demo user */
export const me = {
  name: "Sara Fernando", firstName: "Sara", initials: "SF", streakDays: 12, certificates: 2,
  weeklyGoalDays: 5, weekDone: [true, true, false, true, false, false, false], weekMinutes: 186,
  owned: [ { courseId: "python", progress: 64 }, { courseId: "react", progress: 12 }, { courseId: "ui", progress: 0 },
    { courseId: "photo", progress: 38 }, { courseId: "sql", progress: 100 }, { courseId: "finance", progress: 100 } ],
  resume: { courseId: "python", section: 5, lecture: 43, title: "Grouping and aggregating with groupby", minutesLeft: 11 },
  wishlist: ["agents", "next", "ml"],
  cart: ["react", "ui"],
};

/** Helpers */
export const courseById = (id: string) => courses.find((c) => c.id === id);
export const courseBySlug = (slug: string) => courses.find((c) => c.slug === slug);
export const instructorById = (id: string) => instructors.find((i) => i.id === id);
export const coursesBy = (instructorId: string) => courses.filter((c) => c.instructorId === instructorId);
export const usd = (n: number) => `$${n.toFixed(2)}`;
export const compact = (n: number) => n.toLocaleString("en-US");
export const percentOff = (c: Course) => Math.round((1 - c.price / c.originalPrice) * 100);
