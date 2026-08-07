// Matches the pattern of courseData.js — pure data, no JSX.
// iconKey maps to an icon component defined in ServicesPage.jsx.

export const servicesData = [
  {
    id: "staffing",
    iconKey: "staffing",
    category: "talent",
    title: "IT Staffing",
    summary:
      "We place trained developers, testers, and support engineers directly into your team, on contract or full-time.",
    desc:
      "We place trained developers, testers, and support engineers directly into your team, on contract or full-time. Every candidate has already built real projects in our own training pipeline, so ramp-up is short.",
    items: [
      "Candidate shortlisting from our trained talent pool",
      "Technical screening before any introduction",
      "Contract-to-hire or direct placement",
      "Backfill support if a placement doesn't work out",
    ],
    tags: ["Staff augmentation", "Contract hires", "Vetted talent"],
  },
  {
    id: "ios",
    iconKey: "ios",
    category: "mobile",
    title: "iOS App Development",
    summary:
      "Native Swift apps built for the App Store, backed by our own Node.js and Express API with JWT and Razorpay.",
    desc:
      "Native Swift apps built for the App Store, backed by our own Node.js and Express API with JWT authentication and Razorpay for payments.",
    items: [
      "SwiftUI / UIKit interface",
      "Node.js and Express backend with MongoDB",
      "JWT authentication and Razorpay payments",
      "App Store submission and review handling",
    ],
    tags: ["Swift", "SwiftUI", "Node.js"],
  },
  {
    id: "web",
    iconKey: "web",
    category: "development",
    title: "Web Development",
    summary:
      "Full-stack web apps and dashboards, built on our own React, Vite, Node.js, Express, and MongoDB stack.",
    desc:
      "Full-stack web apps and dashboards, built on the same stack we use to run our own platform: React and Vite on the frontend, Node.js and Express with MongoDB on the backend.",
    items: [
      "Frontend in React and Vite, deployed on Vercel",
      "Backend in Node.js and Express, deployed on Render",
      "MongoDB for data and JWT for authentication",
      "Razorpay integration for payments",
    ],
    tags: ["Node.js", "React + Vite", "MongoDB", "JWT", "Razorpay"],
  },
  {
    id: "uiux",
    iconKey: "uiux",
    category: "design",
    title: "UI/UX Design",
    summary:
      "Wireframes, prototypes, and design systems built around how people actually use the product.",
    desc:
      "Wireframes, prototypes, and design systems built around how people actually use the product, not how it looks in a pitch deck. We test flows before a single line of code is written.",
    items: [
      "User research and competitor audit",
      "Wireframes and interactive prototypes",
      "Design system: components and tokens",
      "Usability testing before handoff to engineering",
    ],
    tags: ["Figma", "Prototyping", "Design systems"],
  },
  {
    id: "ai-ml",
    iconKey: "aiMl",
    category: "development",
    title: "AI & ML Development",
    summary:
      "We build machine learning models and wire large language models into real products, from data pipelines to computer vision to predictive analytics.",
    desc:
      "We build machine learning models and integrate large language models into real products, from data pipelines and computer vision to predictive analytics for business use cases. Work is scoped around a business question, not a technique.",
    items: [
      "Data collection and pipeline setup",
      "Model training, evaluation, and tuning",
      "LLM / API integration into your product",
      "Deployment with a monitoring dashboard",
    ],
    tags: ["Python", "TensorFlow", "LLM integration"],
  },
  {
    id: "android",
    iconKey: "android",
    category: "mobile",
    title: "Android App Development",
    summary:
      "Native apps built in Kotlin, backed by our own Node.js and Express API with MongoDB, JWT authentication, and Razorpay for payments.",
    desc:
      "Native Android apps built in Kotlin, from first wireframe to a live Play Store listing. The backend runs on our own Node.js and Express API, with MongoDB, JWT authentication, and Razorpay for payments.",
    items: [
      "UI built to Material design guidelines",
      "Node.js and Express API with MongoDB",
      "JWT authentication and Razorpay payments",
      "Play Store listing and release management",
    ],
    tags: ["Kotlin", "Node.js", "Razorpay"],
  },
  {
    id: "chrome-ext",
    iconKey: "chrome",
    category: "development",
    title: "Chrome Extension Development",
    summary:
      "Browser extensions that automate a workflow or extend a site's functionality, built to the Manifest V3 spec.",
    desc:
      "Browser extensions that automate a workflow or extend a site's functionality, built on Manifest V3. We handle the Chrome Web Store review process end to end.",
    items: [
      "Manifest V3 architecture",
      "Content scripts and background service workers",
      "Chrome Web Store submission and review handling",
      "Update and versioning support",
    ],
    tags: ["Manifest V3", "JavaScript", "Web Store"],
  },
  {
    id: "marketing",
    iconKey: "marketing",
    category: "marketing",
    title: "Digital Marketing",
    summary:
      "SEO, paid campaigns, and content strategy tuned for tech and service businesses, reported on real numbers.",
    desc:
      "SEO, paid campaigns, and content strategy tuned for tech and service businesses. We report on what's actually moving: traffic, leads, and conversions, not vanity metrics.",
    items: [
      "Keyword research and on-page SEO",
      "Google and Meta ad campaign setup",
      "Content calendar and copywriting",
      "Monthly performance reporting",
    ],
    tags: ["SEO", "Paid ads", "Analytics"],
  },
  {
    id: "flutter",
    iconKey: "flutter",
    category: "mobile",
    title: "Flutter App Development",
    summary:
      "One Dart codebase shipped natively to both iOS and Android, for teams that want feature parity without two builds.",
    desc:
      "One Dart codebase, shipped natively to both iOS and Android. Good for teams that want feature parity across platforms without doubling the build.",
    items: [
      "Single codebase for iOS and Android",
      "State management (Provider, Riverpod, or Bloc)",
      "Node.js and Express backend with MongoDB",
      "JWT authentication and Razorpay payments",
    ],
    tags: ["Dart", "Cross-platform", "Node.js"],
  },
  {
    id: "gps",
    iconKey: "gps",
    category: "development",
    title: "GPS Vehicle Tracking",
    summary:
      "Fleet tracking pairing GPS hardware with a live dashboard: real-time location, geofencing, and trip history.",
    desc:
      "Fleet tracking systems combining GPS hardware with a live dashboard: real-time location, geofencing, and trip history. The dashboard runs on our React and Node.js stack, backed by MongoDB.",
    items: [
      "GPS hardware selection and install guidance",
      "Real-time tracking dashboard in React",
      "Node.js and Express API with MongoDB",
      "Geofencing, alerts, and historical trip reports",
    ],
    tags: ["GPS hardware", "React", "MongoDB"],
  },
];

export const serviceFilters = [
  { id: "all", label: "All" },
  { id: "development", label: "Development" },
  { id: "mobile", label: "Mobile" },
  { id: "design", label: "Design" },
  { id: "marketing", label: "Marketing" },
  { id: "talent", label: "Talent" },
];