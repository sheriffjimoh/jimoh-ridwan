export type Project = {
  slug: string;
  name: string;
  role: string;
  period: string;
  status: string;
  summary: string;
  highlights: string[];
  stack: string[];
  links: { label: string; href: string }[];
  image: string;
};

export const profile = {
  name: "Jimoh Ridwan",
  role: "Flutter Developer & Designer",
  intro:
    "I take mobile products from Figma prototype to the app stores, with real-time features such as live tracking, chat and push notifications.",
  email: "koreder093@gmail.com",
  phone: "+234 813 037 6047",
  cv: "https://docs.google.com/document/d/1t1SCPoGMgXOzpAiRhIjMDJkGrHH5zPxCE_4kaChECGY/edit?usp=drivesdk",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/jimoh-ridwan-53b127240" },
    { label: "GitHub", href: "https://github.com/Ridwan093" },
    { label: "Behance", href: "https://www.behance.net/jimohridwan3" },
  ],
};

export const services = [
  {
    title: "Cross-platform mobile apps",
    body: "Flutter apps for iOS and Android, structured with Riverpod so state stays predictable as workflows grow.",
  },
  {
    title: "Real-time features",
    body: "WebSocket chat and live location, push notifications and REST integrations for payments, search and checkout.",
  },
  {
    title: "Product design",
    body: "Client discovery, product strategy and high-fidelity Figma prototypes before any production code is written.",
  },
];

export const projects: Project[] = [
  {
    slug: "curnectgate",
    name: "CurnectGate",
    role: "Flutter Developer & Designer",
    period: "2025 – 2026",
    status: "Client project. Approved on the App Store, in Google Play closed testing.",
    summary:
      "A production-ready cross-platform app, designed and built from client brief to store release.",
    highlights: [
      "Riverpod architecture for scalable code and clear data flow across complex user workflows.",
      "REST APIs, WebSockets for low-latency sync, and targeted push notifications.",
      "Ran client relations and product strategy, turning business goals into Figma prototypes.",
    ],
    stack: ["Flutter", "Riverpod", "REST", "WebSockets", "Push notifications", "Figma"],
    links: [
      { label: "Play Store", href: "https://play.google.com/store/apps/details?id=com.ges.curnectgate" },
      { label: "App Store", href: "https://apps.apple.com/ng/app/curnectgate/id6761664988" },
    ],
    image: "/images/curnect-gate.png",
  },
  {
    slug: "buaconauto",
    name: "BuaconAuto",
    role: "Flutter Developer & Designer",
    period: "2026",
    status: "Client project for the US market, under review.",
    summary:
      "A driver-side logistics app where drivers accept vehicle transport tasks and manage payment compensation.",
    highlights: [
      "Live tracking from device GPS, streamed over WebSockets to follow vehicles in transit.",
      "Riverpod state for driver availability, active trip routing and payment calculations.",
      "Auto-reply support and custom push notifications for new tasks and urgent route changes.",
    ],
    stack: ["Flutter", "Riverpod", "GPS", "WebSockets", "Push notifications"],
    links: [],
    image: "/images/buacon-auto-main.png",
  },
  {
    slug: "itemcify",
    name: "Itemcify",
    role: "Lead Flutter Developer & Designer",
    period: "2026",
    status: "Client project, in development.",
    summary:
      "A multi-vendor e-commerce marketplace connecting independent storefronts with buyers worldwide.",
    highlights: [
      "Secure one-on-one chat between buyers and vendors over WebSockets.",
      "Store following and live reviews, with Riverpod handling real-time user content.",
      "REST APIs for product indexing and checkout, plus alerts for price drops, messages and shipping.",
    ],
    stack: ["Flutter", "Riverpod", "REST", "WebSockets", "Push notifications"],
    links: [],
    image: "/images/itemcify.jpg",
  },
  {
    slug: "anonymous-messaging",
    name: "Anonymous Messaging App",
    role: "Flutter Developer & Designer",
    period: "Open source",
    status: "Portfolio project.",
    summary: "A privacy-focused app for anonymous communication between users.",
    highlights: [
      "Firebase Auth and Cloud Firestore for real-time messaging.",
      "Data privacy practices to protect message confidentiality.",
      "Wireframed and prototyped in Figma with a remote agile team.",
    ],
    stack: ["Flutter", "Firebase Auth", "Cloud Firestore", "Figma"],
    links: [{ label: "Source on GitHub", href: "https://github.com/Ridwan093/anonymou_message" }],
    image: "/images/anonymous-messaging-app.jpg",
  },
];
