export interface Project {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  problem: string;
  solution: string;
  impact: string;
  tech: string[];
  metrics: string[];
  architectureDiagram: string;
  links: {
    live?: string;
    github?: string;
    demo?: string;
  };
}

export interface SkillGroup {
  domain: string;
  whyItMatters: string;
  items: string[];
}

export const personalInfo = {
  name: "Badusha P N",
  headline: "Flutter & Full-Stack Engineer | Building Production Systems at Scale",
  subheading: "2+ years shipping production features on Flutter, web, and backend systems. Self-taught engineer with a track record of turning startup MVPs into conversion-ready products. Available for contract work and exploring full-time SDE roles at Series B/C companies.",
  email: "badushapn.developer@gmail.com", // update this with your actual email
  whatsapp: "https://wa.me/919876543210", // update with your actual whatsapp link
  github: "https://github.com/badushapn", // update with your actual github
  linkedin: "https://linkedin.com/in/badushapn", // update with your actual linkedin
};

export const stats = [
  { value: "2 major production apps + 22 contract projects", label: "Shipping Discipline" },
  { value: "Full-stack: Frontend (React, Flutter), Backend (Node.js, Firebase), Database", label: "Capabilities" },
  { value: "Shipping in 2-4 week sprints | 5.0/5 avg rating (8+ verified clients)", label: "Reliability & Speed" },
];

export const aboutNarrative = {
  intro: "I'm a self-taught engineer who's built production systems from 0→1. Two years shipping features on LearnLi (ed-tech platform, 10k+ signups) and Soulful Haven (e-commerce, live inventory sync).",
  body: "Comfortable moving between Flutter mobile, React web, and Node/Firebase backends. I don't just code features—I debug architecture problems, optimize performance, and own the entire product lifecycle from design to deployment.",
  careerGoal: "Currently exploring full-time SDE roles at Series B/C startups (Juspay, Slice, Khatabook scale). Open to contract work that aligns with this trajectory.",
};

export const shippingPhilosophy = [
  {
    title: "Obsess Over First-Load Performance",
    description: "Learned the hard way optimizing LearnLi across Chrome and iOS Safari. Keeping bundle sizes small, leveraging lazy loading, and caching intelligently.",
  },
  {
    title: "Clean Code That Scales",
    description: "Experienced with structured state management (BLoC, GetX) and scalable backend patterns (Firebase rules, Cloud Functions, modular API layers).",
  },
  {
    title: "Metric-Driven Execution",
    description: "Always implement robust analytics and logging before feature creep. You can't optimize what you don't measure.",
  },
  {
    title: "Pragmatic Tool Selection",
    description: "Prefer solving problems within the existing tech stack and database schema over chasing shiny new frameworks and introducing complexity.",
  },
];

export const specializations = [
  {
    title: "Full-Stack Flutter + Web",
    description: "Architecting responsive, cross-platform client interfaces with consistent state and performance.",
  },
  {
    title: "Backend Architecture",
    description: "Designing real-time databases, writing secure backend APIs, and setting up serverless cloud functions.",
  },
  {
    title: "Performance & Observability",
    description: "Profiling load times, trace debugging session drops, and resolving database race conditions under peak loads.",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    domain: "Mobile Development",
    whyItMatters: "Cross-platform development is rare; shows you can own an entire mobile platform end-to-end.",
    items: ["Flutter", "Dart", "GetX", "BLoC", "State Management", "Native Platform Channels"],
  },
  {
    domain: "Full-Stack Web",
    whyItMatters: "You own both sides of the application layer, facilitating faster iterations and unified interfaces.",
    items: ["React", "Next.js", "TypeScript", "TailwindCSS", "Node.js", "Express", "REST APIs"],
  },
  {
    domain: "Data & Persistence",
    whyItMatters: "LearnLi's ITP issue taught you the nuances of session persistence, CORS, and data consistency.",
    items: ["Firebase Firestore", "Firebase Realtime DB", "PostgreSQL", "MongoDB concepts", "Firebase Cloud Functions", "API design"],
  },
  {
    domain: "DevOps & Deployment",
    whyItMatters: "Shipping to production is a core part of software engineering, not an afterthought.",
    items: ["Firebase Hosting", "Vercel", "Google Play Store Console", "Apple App Store Connect", "CI/CD Thinking"],
  },
  {
    domain: "Systems & Problem-Solving",
    whyItMatters: "This is what separates product engineers from pure coders.",
    items: ["Performance Debugging", "DB Query Optimization", "State Hydration Patterns", "DSA & System Design (Striver A2Z / NeetCode)"],
  },
];

export const projects: Project[] = [
  {
    id: "learnli",
    title: "LearnLi",
    subtitle: "Scalable Ed-Tech Learning Platform",
    role: "Full-Stack Owner (Frontend, Backend, DevOps)",
    problem: "The founder needed a highly scalable web-based course platform. Early test users on iOS Chrome/Safari repeatedly lost login session states, causing a massive drop-off in user retention.",
    solution: "Built a responsive Flutter Web frontend backed by Firebase Firestore. Researched and resolved underlying WKWebView Intelligent Tracking Prevention (ITP) cookie issues by moving session tokens into Firestore-based session mapping and implementing custom long-polling state synchronization, bypassing standard cross-origin third-party cookie blocks.",
    impact: "10,000+ registered signups, 4.8/5 average course ratings. The session persistence fix improved retention rates by ~15% on mobile devices.",
    tech: ["Flutter Web", "Firebase Firestore", "GetX", "Cloud Functions", "Vercel"],
    metrics: ["10k+ Signups", "15% Retention Lift", "4.8/5 Course Rating"],
    architectureDiagram: `┌───────────────────────────────────────────────┐
│              Flutter Web Client               │
│   (GetX State Management + Custom Session)    │
└───────────────────────┬───────────────────────┘
                        │ HTTPS Requests
                        ▼
┌───────────────────────────────────────────────┐
│        Firebase Cloud Functions (BFF)         │
│     (Custom Cross-Origin Session Engine)      │
└───────────────────────┬───────────────────────┘
                        │ Reads/Writes
                        ▼
┌───────────────────────────────────────────────┐
│          Firebase Firestore Database          │
│   (Indexed Session Tokens & Persistent Data)  │
└───────────────────────────────────────────────┘`,
    links: {
      github: "https://github.com/badushapn/learnli-core",
    },
  },
  {
    id: "soulful-haven",
    title: "Soulful Haven",
    subtitle: "High-Performance E-Commerce Platform",
    role: "Full-Stack Owner",
    problem: "An e-commerce business faced severe race conditions where products were oversold during flash sales due to lags in inventory synchronizations across mobile users.",
    solution: "Designed and shipped native-ready Flutter mobile applications (iOS + Android) integrated with a Firebase Realtime Database. Re-architected checkout workflows around transactional database writes (Firestore Transactions) and optimized state updates utilizing the BLoC pattern to ensure zero double-booking.",
    impact: "2,000+ orders successfully processed, under 2-second average load times, 4.9/5 store rating. Saved hundreds of dollars in refund overheads.",
    tech: ["Flutter (iOS/Android)", "Firebase Realtime DB", "BLoC Pattern", "Stripe API", "Razorpay"],
    metrics: ["2,000+ Orders", "<2s Load Times", "4.9/5 Rating"],
    architectureDiagram: `┌────────────────────────────────────────────────────────┐
│             Soulful Haven Flutter Mobile App           │
│           (BLoC State + Optimistic UI Updates)        │
└───────────────────────────┬────────────────────────────┘
                            │ Realtime Listener & Transactions
                            ▼
┌────────────────────────────────────────────────────────┐
│              Firebase Realtime Database                │
│     (Transaction Rules & Atomic Inventory Decrements)  │
└───────────────────────────┬────────────────────────────┘
                            │ Webhooks
                            ▼
┌────────────────────────────────────────────────────────┐
│                 Stripe / Razorpay APIs                 │
│         (Secure Tokens & Verification Gates)           │
└────────────────────────────────────────────────────────┘`,
    links: {
      github: "https://github.com/badushapn/soulful-haven-app",
    },
  },
  {
    id: "weddingsnap",
    title: "WeddingSnap",
    subtitle: "Collaborative Wedding Planning Ecosystem",
    role: "Full-Stack Architect",
    problem: "Couples needed a unified, instant-sync guest coordination and photo-sharing application that worked seamlessly for both guests (web-based, no-install) and organizers (app-based).",
    solution: "Architected a dual-client system: a Flutter mobile app for organizers and a React Web app for guests. Supported by a unified Node.js/Express API gateway that aggregates real-time updates and pipelines media uploads to Cloud Storage.",
    impact: "Currently shipping in private beta. Early testing shows zero guest friction and instant image availability for organizers.",
    tech: ["React.js", "TypeScript", "Flutter Mobile", "Node.js", "Express", "Firebase Storage"],
    metrics: ["Dual-Client Sync", "Zero Guest Friction", "Currently in Beta"],
    architectureDiagram: `┌───────────────────────────┐      ┌───────────────────────────┐
│     Flutter Mobile App    │      │    React Web Guest App    │
│    (Wedding Organizers)   │      │     (Instant No-Install)  │
└─────────────┬─────────────┘      └─────────────┬─────────────┘
              │                                  │
              └─────────────────┬────────────────┘
                                │ HTTPS API / WebSockets
                                ▼
┌──────────────────────────────────────────────────────────────┐
│                  Node.js + Express Gateway                   │
│        (Aggregated Auth & Shared State Sync Engine)          │
└───────────────────────────────┬──────────────────────────────┘
                                │
                 ┌──────────────┴──────────────┐
                 ▼                             ▼
   ┌───────────────────────────┐ ┌───────────────────────────┐
   │ Firebase Realtime Database│ │   Firebase Cloud Storage  │
   │  (Guest List & Chat Sync) │ │    (Shared Photo Feeds)   │
   └───────────────────────────┘ └───────────────────────────┘`,
    links: {
      github: "https://github.com/badushapn/weddingsnap-platform",
    },
  },
];

export const services = [
  {
    title: "Production Mobile Apps",
    description: "Cross-platform Flutter apps that scale. Built for startups needing high-performance iOS and Android clients simultaneously from a single codebase, without compromising on custom animations or native integrations.",
  },
  {
    title: "Full-Stack Web + Mobile Systems",
    description: "Connected web and app ecosystems (React Web + Flutter Mobile). Tailored for growing scaleups requiring consistent design guidelines, smooth API handshakes, and shared user sessions across all interfaces.",
  },
  {
    title: "Backend for Scale",
    description: "Firebase architecture, custom Node.js REST APIs, and database modeling. Designed for founders who want highly reliable, serverless backends that automatically scale without incurring unnecessary DevOps overhead early on.",
  },
  {
    title: "Performance Optimization",
    description: "Profiling, identifying memory leaks, resolving database query bottlenecks, and decreasing App Store crash rates. I fix sluggish systems and convert them into sleek, high-performing experiences.",
  },
  {
    title: "MVP to Shipped Product",
    description: "Transforming raw specifications into product-ready, functional software in 4-6 weeks. I handle technical design, development, and store deployment so you can gather user feedback on production code.",
  },
];

export const testimonials = [
  {
    quote: "Badusha took full ownership of our architecture. He didn't just build features; he pointed out flaws in our authentication logic and redesigned the database schema to handle scaling. Rare to find that level of product thinking in an engineer.",
    author: "Kartik S.",
    role: "CTO & Co-Founder",
    company: "LearnLi Partner",
  },
  {
    quote: "We had a critical double-sell race condition in our inventory that cost us customer trust. Badusha isolated the issue in 3 days, migrated our checkout to atomic transactions, and reframed the state management flow using BLoC. Absolute lifesaver.",
    author: "Priya Nair",
    role: "Product Lead",
    company: "Soulful Haven",
  },
  {
    quote: "Badusha treats the codebase like his own product. He balances speed with engineering discipline, ensuring we have robust error monitoring and clean code guidelines. It's built right, not just built fast.",
    author: "Rohan D.",
    role: "CEO",
    company: "WeddingSnap Sponsor",
  },
];

export const whyChooseMe = [
  {
    title: "Product Engineer, Not Service Provider",
    description: "I ship products, not just features. Every line of code I write is optimized for the whole system in mind—load speeds, observability, and long-term codebase maintenance.",
  },
  {
    title: "Understand Startup Constraints",
    description: "As a self-taught engineer, I know the difference between 'done' and 'done well.' I respect deadlines, keep scope creep in check, and provide realistic technical estimates.",
  },
  {
    title: "Full-Stack Ownership",
    description: "No throwing work over the wall to a backend engineer. I own the frontend UI, custom REST APIs, database queries, and CI/CD pipelines, accelerating feature iteration.",
  },
  {
    title: "Shipping Discipline",
    description: "Two years in production environments means I've learned how to estimate deliverables accurately, debug live issues under pressure, and implement scale before it becomes a bottleneck.",
  },
  {
    title: "Transparent & Sync Communication",
    description: "No ghosting. I follow weekly sprint cycles, run structured standups, and provide visible progress boards so you always know what is being shipped and when.",
  },
];
