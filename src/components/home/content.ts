import {
  Atom,
  BrainCircuit,
  Building2,
  Cloud,
  Compass,
  Globe,
  Hammer,
  Landmark,
  LayoutDashboard,
  LineChart,
  Lock,
  MonitorSmartphone,
  Rocket,
  Smartphone,
  Sparkles,
  Target,
  Timer,
  Users,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  icon: LucideIcon;
  pitch: string;
  points: string[];
};

export const services: Service[] = [
  {
    slug: "web-design",
    title: "Web design",
    icon: Globe,
    pitch: "Brand-led websites that look sharp and convert visitors into customers.",
    points: ["UX research and wireframes", "Design systems", "Accessible, fast, responsive"],
  },
  {
    slug: "web-applications",
    title: "Web applications",
    icon: LayoutDashboard,
    pitch: "Scalable platforms, portals and dashboards built for real workloads.",
    points: ["Custom SaaS and internal tools", "APIs and integrations", "Cloud-native architecture"],
  },
  {
    slug: "mobile-applications",
    title: "Mobile applications",
    icon: Smartphone,
    pitch: "Polished iOS and Android apps your users actually keep installed.",
    points: ["Native and cross-platform", "Offline-first and secure", "App store launch support"],
  },
  {
    slug: "desktop-applications",
    title: "Desktop applications",
    icon: MonitorSmartphone,
    pitch: "Powerful Windows, macOS and Linux software for demanding workflows.",
    points: ["Performance-critical tooling", "Hardware and device integration", "Auto-update and deployment"],
  },
  {
    slug: "machine-learning-applications",
    title: "Machine learning applications",
    icon: BrainCircuit,
    pitch: "Put models to work inside products people use every day.",
    points: ["Vision, language and prediction", "Model serving and MLOps", "Human-in-the-loop design"],
  },
  {
    slug: "machine-learning-and-data",
    title: "Machine learning and data",
    icon: LineChart,
    pitch: "From raw data to trained, validated models and decision-ready insight.",
    points: ["Data pipelines and analytics", "Custom model development", "Evaluation and monitoring"],
  },
  {
    slug: "cloud-infrastructure-and-automation",
    title: "Cloud infrastructure and automation",
    icon: Cloud,
    pitch: "Resilient, cost-aware cloud foundations that deploy and scale themselves.",
    points: ["AWS, Azure and Google Cloud setup", "Infrastructure as code and CI/CD", "Monitoring, security and cost control"],
  },
];

export const audiences = [
  {
    title: "Businesses",
    icon: Building2,
    text: "Startups to enterprises: we turn operational pain points into software that scales with you.",
  },
  {
    title: "Government",
    icon: Landmark,
    text: "Public-sector digital projects delivered with security, compliance and accessibility front of mind.",
  },
  {
    title: "Deep tech",
    icon: Atom,
    text: "R&D-heavy products in AI, data-intensive systems and emerging technology, from prototype to production.",
  },
  {
    title: "And many more",
    icon: Sparkles,
    text: "Education, health, logistics, finance and beyond. If it needs great technology, we can help.",
  },
];

export const reasons = [
  { title: "Senior expertise", icon: Users, text: "Experienced engineers and designers on your project, not a revolving door of juniors." },
  { title: "Reliable delivery", icon: Timer, text: "Clear milestones, honest estimates and regular demos so there are no surprises." },
  { title: "Business-first", icon: Target, text: "We start from your goals and measure success by outcomes, not lines of code." },
  { title: "Secure by default", icon: Lock, text: "Security, privacy and quality are built into every stage, not bolted on at the end." },
];

export const steps = [
  { title: "Discover", icon: Compass, text: "We learn your goals, users and constraints, then define scope and success measures." },
  { title: "Design", icon: Sparkles, text: "Prototypes and architecture you can see and test before we commit to a build." },
  { title: "Build", icon: Hammer, text: "Iterative sprints with working software every couple of weeks." },
  { title: "Launch & support", icon: Rocket, text: "Smooth go-live, monitoring and ongoing improvement as your needs grow." },
];

// Placeholder figures: replace with real numbers before launch.
export const stats = [
  { value: "50+", label: "Projects delivered" },
  { value: "12", label: "Industries served" },
  { value: "10+", label: "Years of experience" },
  { value: "98%", label: "Client satisfaction" },
];

// Placeholder case studies: replace with real work before launch.
export const caseStudies = [
  {
    tag: "Government",
    title: "Citizen services platform",
    text: "A secure, accessible portal that moved a paper-based process online and cut processing time dramatically.",
    result: "Faster, fully digital service",
  },
  {
    tag: "Machine learning",
    title: "Predictive operations app",
    text: "A forecasting model embedded in a web dashboard, helping a business plan stock and staffing with confidence.",
    result: "Data-driven planning",
  },
  {
    tag: "Mobile",
    title: "Field team companion app",
    text: "An offline-first mobile app that keeps distributed teams in sync, even without a connection.",
    result: "Work anywhere, sync later",
  },
];


// Placeholder testimonials: replace with real client quotes before launch.
export const testimonials = [
  {
    quote: "Matecam understood our problem faster than anyone else we spoke to, and delivered exactly what we needed.",
    name: "Client name",
    role: "Director, Business customer",
    initials: "CN",
  },
  {
    quote: "Professional, transparent and technically excellent. They made a complex project feel manageable.",
    name: "Client name",
    role: "Programme lead, Public sector",
    initials: "CN",
  },
  {
    quote: "Their machine learning expertise took our prototype to a production system we can rely on.",
    name: "Client name",
    role: "CTO, Deep tech company",
    initials: "CN",
  },
];

export const faqs = [
  { q: "Do you work with early-stage startups?", a: "Yes. We help startups validate ideas, build MVPs quickly and plan an architecture that can grow with the product." },
  { q: "Can you handle government and regulated projects?", a: "Yes. We have experience with public-sector requirements around security, accessibility, data protection and procurement processes." },
  { q: "Do you build machine learning into existing products?", a: "Absolutely. We can add ML features to an existing system or build a new ML-powered application from the data up." },
  { q: "How are projects priced?", a: "Depending on the work, we offer fixed-scope pricing or time-and-materials. After a discovery conversation, you'll receive a clear proposal." },
  { q: "What happens after launch?", a: "We offer support and maintenance plans covering monitoring, updates and new features, so your product keeps improving." },
  { q: "Which technologies do you use?", a: "We pick the right tool for the job, from modern web frameworks and native mobile toolkits to Python-based ML stacks and cloud platforms." },
];

export const footerColumns = [
  {
    title: "Services",
    links: services.map((s) => ({ label: s.title, href: `/services/${s.slug}` })),
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Customers", href: "/customers" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  {
    title: "Sectors",
    links: [
      { label: "Businesses", href: "/services" },
      { label: "Government", href: "/services" },
      { label: "Deep tech", href: "/services" },
    ],
  },
];

