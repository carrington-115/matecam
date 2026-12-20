// Sample content for the service detail pages.
// Customer names, stories and quotes are PLACEHOLDERS: replace with real
// customer stories (and real permission to use them) before launch.
// Photos are from Unsplash (free under the Unsplash License), stored in /public/images.

export const img = (id: string) => `/images/${id}.jpg`;

export type ServiceDetail = {
  heroTitle: string;
  heroHighlight: string;
  heroText: string;
  heroImage: string;
  heroAlt: string;
  logosSub: string;
  uses: { title: string; text: string; image: string }[];
  benefits: { title: string; text: string }[];
  tools: { title: string; text: string; image: string }[];
  stories: {
    company: string;
    name: string;
    role: string;
    story: string;
    image: string;
  }[];
  faqs: { q: string; a: string }[];
};

const people = {
  amara: { name: "Amara Okafor", role: "Head of Brand", image: img("1494790108377-be9c29b29330") },
  walter: { name: "Walter Brandt", role: "Operations Director", image: img("1472099645785-5658abf4ff4e") },
  daniel: { name: "Daniel Rossi", role: "Chief Product Officer", image: img("1500648767791-00dcc994a43e") },
  priya: { name: "Priya Nair", role: "Programme Manager", image: img("1573496359142-b8d87734a5a2") },
  elena: { name: "Elena Petrova", role: "Head of Digital", image: img("1580489944761-15a19d654956") },
  marcus: { name: "Marcus Reyes", role: "Founder and CEO", image: img("1507003211169-0a1dd7228f2d") },
  victor: { name: "Victor Lang", role: "IT Director", image: img("1560250097-0b93528c311a") },
  rachel: { name: "Rachel Moore", role: "Chief Operating Officer", image: img("1590650213165-c1fef80648c4") },
  hannah: { name: "Hannah Cole", role: "Head of Analytics", image: img("1438761681033-6461ffad8d80") },
};

export const serviceDetails: Record<string, ServiceDetail> = {
  "web-design": {
    heroTitle: "Websites that make your brand",
    heroHighlight: "impossible to ignore",
    heroText:
      "We research your customers, shape the story and design fast, accessible websites that turn visitors into enquiries and sales.",
    heroImage: img("1581291518857-4e27b48ff24e"),
    heroAlt: "Designer sketching a website wireframe on paper",
    logosSub: "Brands that trust us to design the first impression their customers get.",
    uses: [
      { title: "Understand your audience", text: "Interviews, analytics and competitor reviews reveal what your visitors need and where today's site loses them.", image: img("1507238691740-187a5b1d37b8") },
      { title: "Shape the look and feel", text: "Colour, type and layout come together as a design system that keeps every page consistent and on brand.", image: img("1561070791-2526d30994b5") },
      { title: "Build and test with real people", text: "Clickable prototypes are tested early, so problems get fixed on paper instead of after launch.", image: img("1559526324-4b87b5e36e44") },
      { title: "Launch and keep improving", text: "We go live smoothly, then track results and refine pages so the site keeps earning its keep.", image: img("1521737604893-d14cc237f11d") },
    ],
    benefits: [
      { title: "More enquiries", text: "Clear journeys and calls to action guide visitors to the step you want them to take." },
      { title: "A stronger brand", text: "A consistent, memorable look builds trust before anyone speaks to you." },
      { title: "Fast on every device", text: "Pages load quickly and adapt cleanly from phones to widescreen monitors." },
      { title: "Open to everyone", text: "Accessible design widens your audience and supports legal compliance." },
    ],
    tools: [
      { title: "Brand story workshop", text: "A guided session that turns your goals and audience into a clear message for the site.", image: img("1527689368864-3a821dbccc34") },
      { title: "Conversion scorecard", text: "A plain-English review of your current site that shows where visitors drop off and why.", image: img("1563986768609-322da13575f3") },
      { title: "Content planner", text: "A page-by-page plan so copy and imagery are ready before design begins.", image: img("1572021335469-31706a17aaef") },
      { title: "Launch readiness checklist", text: "Everything to confirm before go-live, from search visibility to accessibility.", image: img("1553877522-43269d4ea984") },
    ],
    stories: [
      { company: "Brightleaf Foods", ...people.amara, story: "Our old site hid what makes us special. The new one tells our story in seconds, and enquiries from the website nearly doubled in the first quarter." },
      { company: "Harbor & Finch Legal", ...people.walter, story: "Matecam listened first and designed second. Clients tell us the site feels like walking into our office: calm, clear and trustworthy." },
    ],
    faqs: [
      { q: "How long does a website design project take?", a: "Most business websites take 6 to 10 weeks from discovery to launch. Larger sites with custom features take longer, and we give you a clear timeline in the proposal." },
      { q: "Do you write the content as well?", a: "We can. We offer content planning and copywriting support, or we can work with your team and agency so the words and design are built together." },
      { q: "Will my site work well on phones?", a: "Yes. Every page is designed for small screens first and tested on real devices, so it works well everywhere." },
      { q: "Can we update the site ourselves after launch?", a: "Yes. We set up simple editing tools and train your team, so everyday changes do not need a developer." },
      { q: "Do you redesign existing websites?", a: "Absolutely. We start with an audit of what works today so we keep your strengths and fix what holds the site back." },
      { q: "What happens after launch?", a: "We offer optional support and improvement plans covering updates, performance and new pages as your business grows." },
    ],
  },

  "web-applications": {
    heroTitle: "Web platforms built to carry",
    heroHighlight: "real workloads",
    heroText:
      "Portals, dashboards and SaaS products designed around how your people actually work, and engineered to grow with your customers.",
    heroImage: img("1460925895917-afdab827c52f"),
    heroAlt: "Laptop showing an analytics dashboard web application",
    logosSub: "Teams that run important parts of their business on platforms we built.",
    uses: [
      { title: "Replace spreadsheets and email chains", text: "Scattered manual processes become one dependable system everyone can see and trust.", image: img("1498050108023-c5249f4df085") },
      { title: "Give customers a self-service portal", text: "Customers check orders, download documents and raise requests without waiting for your team.", image: img("1555066931-4365d14bab8c") },
      { title: "Connect the tools you already use", text: "Your accounting, CRM and messaging tools share data automatically, with no more double entry.", image: img("1519389950473-47ba0277781c") },
      { title: "Launch a new software product", text: "We take an idea from prototype to a paying-customer SaaS, then scale it as demand grows.", image: img("1556761175-5973dc0f32e7") },
    ],
    benefits: [
      { title: "Hours back every week", text: "Automation removes repetitive admin so your team can focus on higher-value work." },
      { title: "One source of truth", text: "Everyone works from the same up-to-date information, which cuts errors and confusion." },
      { title: "Built to scale", text: "The platform handles ten users or ten thousand without a rebuild." },
      { title: "Fits your process", text: "Software shaped around your workflow, not the other way round." },
    ],
    tools: [
      { title: "Process mapping session", text: "We chart how work flows today and pinpoint where time and money leak away.", image: img("1486312338219-ce68d2c6f44d") },
      { title: "Clickable prototype", text: "See and try your platform before a line of production code is written.", image: img("1522071820081-009f0129c71c") },
      { title: "Impact tracker", text: "A simple scoreboard of the hours saved and errors avoided once you go live.", image: img("1559136555-9303baea8ebd") },
      { title: "Rollout playbook", text: "Training material and a phased plan that helps your whole team adopt the new system.", image: img("1574717024653-61fd2cf4d44d") },
    ],
    stories: [
      { company: "Meridian Logistics", ...people.daniel, story: "Dispatch used to live in spreadsheets. Now every driver, order and invoice is in one portal, and we process orders in a fraction of the time." },
      { company: "Clearwater Health Partners", ...people.priya, story: "The team understood our compliance needs from day one. Patients now book and manage visits online, and our front desk finally has breathing room." },
    ],
    faqs: [
      { q: "What is the difference between a website and a web application?", a: "A website mainly shares information. A web application lets people do things: log in, manage data, make payments or collaborate. We build the second kind." },
      { q: "Can you integrate with the software we already use?", a: "Yes. We regularly connect platforms to accounting, CRM, payment and messaging tools so data flows without manual work." },
      { q: "How do you keep our data secure?", a: "Security is part of every stage: access controls, encryption, regular reviews and testing before and after launch." },
      { q: "Do we own the software you build?", a: "Yes. You own the code and the data, and we hand over full documentation." },
      { q: "Can we start small and grow the platform later?", a: "That is how we recommend working. We launch a focused first version, learn from real use and add features in stages." },
      { q: "Do you provide support after launch?", a: "Yes. We offer monitoring, fixes and improvement plans so the platform stays reliable and keeps evolving." },
      { q: "How much does a web application cost?", a: "It depends on scope. After a short discovery conversation we provide a clear proposal, with fixed-scope or flexible options." },
    ],
  },

  "mobile-applications": {
    heroTitle: "Mobile apps your customers",
    heroHighlight: "keep on their home screen",
    heroText:
      "Polished iOS and Android apps designed around real habits, built to work reliably even when the signal does not.",
    heroImage: img("1512941937669-90a1b58e7e9c"),
    heroAlt: "Smartphone showing a screen of mobile apps",
    logosSub: "Companies whose customers and staff rely on mobile apps we delivered.",
    uses: [
      { title: "Reach customers where they are", text: "Ordering, booking and loyalty features sit one tap away on the device people check most.", image: img("1516321318423-f06f85e504b3") },
      { title: "Equip field teams", text: "Inspections, job cards and signatures are captured on site and sync when back online.", image: img("1573164713714-d95e436ab8d6") },
      { title: "Keep people engaged", text: "Smart notifications and personal content bring users back for the right reasons.", image: img("1522202176988-66273c2fd55f") },
      { title: "Launch in the app stores", text: "We handle store submission, reviews and release planning so launch day goes smoothly.", image: img("1600880292203-757bb62b4baf") },
    ],
    benefits: [
      { title: "Closer customer relationships", text: "A direct, always-available channel increases repeat use and loyalty." },
      { title: "Works offline", text: "Your teams stay productive in basements, remote sites and patchy coverage." },
      { title: "One experience, two platforms", text: "iOS and Android users get a consistent, high-quality app." },
      { title: "Secure by design", text: "Personal and business data stays protected on the device and in transit." },
    ],
    tools: [
      { title: "User journey mapping", text: "A visual map of every step your users take, so the app feels effortless from day one.", image: img("1488590528505-98d2b5aba04b") },
      { title: "Feature priority board", text: "A simple way to decide what goes in version one and what can wait.", image: img("1507238691740-187a5b1d37b8") },
      { title: "Beta testing programme", text: "Early users try the app and give feedback before the public launch.", image: img("1504384308090-c894fdcc538d") },
      { title: "Store launch kit", text: "Screenshots, descriptions and a release timeline that get your app approved and noticed.", image: img("1542744173-8e7e53415bb0") },
    ],
    stories: [
      { company: "Sunrise Fitness Collective", ...people.elena, story: "Members now book classes and track progress from one app. Retention is up, and the team shipped updates every few weeks without a hitch." },
      { company: "Fieldline Services", ...people.marcus, story: "Our engineers used to drive back to the office to file paperwork. Now every job is closed on the spot, even in places with no signal." },
    ],
    faqs: [
      { q: "Should we build for iOS, Android or both?", a: "Most clients need both. We will recommend the best approach for your audience and budget, whether that is native apps or one shared codebase." },
      { q: "How long does it take to build a mobile app?", a: "A focused first version typically takes 3 to 5 months, including design, testing and store launch." },
      { q: "Will the app work without internet?", a: "It can. We design offline-first features where needed, so data is stored safely and syncs when the connection returns." },
      { q: "Do you handle the app store submission?", a: "Yes. We prepare, submit and manage the review process for both major stores." },
      { q: "Can you improve an app we already have?", a: "Yes. We review what exists, fix performance and usability issues, and add new features without starting over." },
      { q: "How do you make sure users actually like the app?", a: "We test with real people throughout: early prototypes, a beta programme and feedback after launch." },
    ],
  },

  "desktop-applications": {
    heroTitle: "Desktop software for work that",
    heroHighlight: "demands more power",
    heroText:
      "Fast, dependable Windows, macOS and Linux applications for specialist workflows, heavy data and connected equipment.",
    heroImage: img("1534972195531-d756b9bfa9f2"),
    heroAlt: "Developer workstation with code on large monitors",
    logosSub: "Organisations running demanding workflows on desktop tools we engineered.",
    uses: [
      { title: "Handle heavy workloads", text: "Large files, complex calculations and real-time processing run smoothly on the machine in front of you.", image: img("1555949963-ff9fe0c870eb") },
      { title: "Connect to equipment", text: "Scanners, sensors, printers and lab instruments feed directly into the software your team uses.", image: img("1581094794329-c8112a89af12") },
      { title: "Work in secure environments", text: "Sensitive data stays inside your network, with controlled access and full audit trails.", image: img("1486312338219-ce68d2c6f44d") },
      { title: "Modernise ageing tools", text: "We replace slow, unsupported legacy programs without disrupting the people who rely on them.", image: img("1517245386807-bb43f82c33c4") },
    ],
    benefits: [
      { title: "Speed you can feel", text: "Software that responds instantly, even with demanding data and long sessions." },
      { title: "Works anywhere", text: "Reliable operation without internet, with automatic updates when connected." },
      { title: "Hardware ready", text: "Smooth integration with the specialist devices your work depends on." },
      { title: "Easy to roll out", text: "Simple installation and updates across every machine in your organisation." },
    ],
    tools: [
      { title: "Workflow audit", text: "We watch how your experts really work, then identify the biggest wins for new software.", image: img("1531297484001-80022131f5a1") },
      { title: "Migration roadmap", text: "A step-by-step plan for moving from your old tool with no lost data and no downtime.", image: img("1498050108023-c5249f4df085") },
      { title: "Pilot group programme", text: "A small team tries the software first, so rollout is calm and confident.", image: img("1553877522-43269d4ea984") },
      { title: "Training and handover pack", text: "Guides, videos and sessions that help your people become fluent quickly.", image: img("1559136555-9303baea8ebd") },
    ],
    stories: [
      { company: "Aldervale Engineering", ...people.victor, story: "Our analysts used to wait minutes for reports. The new desktop tool does it in seconds and talks directly to our test rigs." },
      { company: "Northgate Imaging", ...people.rachel, story: "They replaced a twenty-year-old program without a single day of lost work. Our staff were up to speed within a week." },
    ],
    faqs: [
      { q: "Why choose a desktop application over a web app?", a: "Desktop software is the best fit for heavy processing, offline work, hardware connections and tightly controlled environments." },
      { q: "Which operating systems do you support?", a: "Windows, macOS and Linux. We can build one app that runs on all three or tailor it to a single platform." },
      { q: "Can you replace our old legacy software?", a: "Yes. We plan the migration carefully so your data moves across safely and your team keeps working throughout." },
      { q: "How do updates reach our users?", a: "We build in automatic, controlled updates, so everyone stays on the latest secure version without effort." },
      { q: "Can the software connect to our equipment?", a: "Yes. We regularly integrate scanners, sensors, printers and specialist devices." },
      { q: "Is desktop software secure?", a: "It can be very secure. We apply encryption, access controls and audit logging suited to your industry." },
    ],
  },

  "machine-learning-applications": {
    heroTitle: "Put intelligence to work inside",
    heroHighlight: "the products people use",
    heroText:
      "We turn machine learning from a promising idea into dependable features that save time, spot patterns and delight your customers.",
    heroImage: img("1677442136019-21780ecad995"),
    heroAlt: "Abstract illustration representing artificial intelligence",
    logosSub: "Forward-looking teams adding intelligent features to their products.",
    uses: [
      { title: "Automate repetitive decisions", text: "Routine reviews, sorting and approvals are handled automatically, with people stepping in only for the tricky cases.", image: img("1620712943543-bcc4688e7485") },
      { title: "Understand text and conversations", text: "Assistants and search tools that read documents and answer questions in plain language.", image: img("1535378917042-10a22c95931a") },
      { title: "Spot problems before they grow", text: "Models flag unusual activity, risk and quality issues early, so you can act in time.", image: img("1526374965328-7f61d4dc18c5") },
      { title: "Personalise every experience", text: "Recommendations and content adapt to each user, increasing engagement and sales.", image: img("1550751827-4bd374c3f58b") },
    ],
    benefits: [
      { title: "Faster decisions", text: "Answers and actions in seconds that used to take hours of manual effort." },
      { title: "Lower running costs", text: "Automation handles volume so your team does not have to grow with it." },
      { title: "Better accuracy", text: "Consistent results that improve as more real-world data comes in." },
      { title: "A clear competitive edge", text: "Smart features that competitors without this expertise cannot easily copy." },
    ],
    tools: [
      { title: "AI opportunity workshop", text: "We help you find where intelligent features will create the most value in your business.", image: img("1460925895917-afdab827c52f") },
      { title: "Proof-of-value pilot", text: "A small, fast experiment that shows real results before you commit to a full build.", image: img("1573164713714-d95e436ab8d6") },
      { title: "Responsible AI review", text: "A practical check for fairness, privacy and safety so you can launch with confidence.", image: img("1572021335469-31706a17aaef") },
      { title: "Performance dashboard", text: "A simple view of how well the system is doing and where it can improve.", image: img("1521737604893-d14cc237f11d") },
    ],
    stories: [
      { company: "Lumen Insurance Group", ...people.hannah, story: "Claims that took days are triaged in minutes. Adjusters now spend their time on the complex cases that need a human." },
      { company: "Orchard Retail", ...people.marcus, story: "Personalised recommendations lifted our average basket size within weeks, and we finally understand what our shoppers want." },
    ],
    faqs: [
      { q: "Do we need a lot of data to get started?", a: "Not always. We assess what you have, and often begin with a pilot built on modest data, then grow from there." },
      { q: "Can you add AI to a product we already run?", a: "Yes. We can add intelligent features to an existing system without rebuilding it." },
      { q: "How do you keep humans in control?", a: "We design human review into the workflow, so people oversee important decisions and can correct the system." },
      { q: "How do you protect our data and privacy?", a: "Your data stays under your control. We apply strict access rules and can keep sensitive information inside your own environment." },
      { q: "How do we know the AI is working well?", a: "We agree clear success measures up front and give you a dashboard that tracks them over time." },
      { q: "How long does an AI project take?", a: "A proof-of-value pilot usually takes 4 to 8 weeks. Full products take longer depending on scope." },
      { q: "Is AI right for every business problem?", a: "No, and we will tell you honestly. If a simpler solution works better, that is what we recommend." },
    ],
  },

  "machine-learning-and-data": {
    heroTitle: "Turn your raw data into",
    heroHighlight: "decisions you can trust",
    heroText:
      "From messy spreadsheets to validated models and clear dashboards, we help you learn from the information you already hold.",
    heroImage: img("1551288049-bebda4e38f71"),
    heroAlt: "Analytics dashboard with charts on a laptop screen",
    logosSub: "Organisations that make confident decisions using insight we helped unlock.",
    uses: [
      { title: "Bring your data together", text: "Information scattered across systems is cleaned and joined into one reliable picture.", image: img("1451187580459-43490279c0fa") },
      { title: "See what is really happening", text: "Clear dashboards show performance, trends and problems as they emerge.", image: img("1488590528505-98d2b5aba04b") },
      { title: "Predict what happens next", text: "Forecasts for demand, churn and risk help you plan stock, staff and budgets.", image: img("1574717024653-61fd2cf4d44d") },
      { title: "Share insight across the business", text: "Everyone from the boardroom to the front line gets the numbers they need, in plain language.", image: img("1556761175-5973dc0f32e7") },
    ],
    benefits: [
      { title: "Confident decisions", text: "Choices backed by evidence instead of gut feel and guesswork." },
      { title: "Hidden savings found", text: "Waste, delays and missed revenue become visible and fixable." },
      { title: "Trustworthy numbers", text: "One agreed version of the truth that every team can rely on." },
      { title: "Earlier warnings", text: "Spot changes in customers and markets before they hit your results." },
    ],
    tools: [
      { title: "Data health check", text: "A quick review of what data you hold, its quality and what it could tell you.", image: img("1519389950473-47ba0277781c") },
      { title: "Question-first workshop", text: "We start with the decisions you need to make, then work out what data answers them.", image: img("1542744173-8e7e53415bb0") },
      { title: "Executive scorecard", text: "A one-page view of the measures that matter most, refreshed automatically.", image: img("1555066931-4365d14bab8c") },
      { title: "Insight briefings", text: "Regular, jargon-free summaries that explain what changed and what to do about it.", image: img("1522202176988-66273c2fd55f") },
    ],
    stories: [
      { company: "Pinewood Hospitality", ...people.priya, story: "We forecast bookings and staffing weeks ahead now. Waste is down and our teams are never caught short on busy weekends." },
      { company: "Granite Capital", ...people.victor, story: "Matecam turned fifteen reporting spreadsheets into one dashboard. Month-end reporting went from a week to an afternoon." },
    ],
    faqs: [
      { q: "Our data is messy. Can you still help?", a: "Yes. Most organisations start that way. Cleaning and organising data is a core part of what we do." },
      { q: "What is the difference between analytics and machine learning?", a: "Analytics explains what has happened. Machine learning goes further, predicting what is likely to happen and automating decisions." },
      { q: "Where will our data be stored?", a: "Wherever suits you: your own systems or a secure cloud environment. You stay in control of access." },
      { q: "How quickly will we see results?", a: "Many clients see their first useful dashboard within a few weeks, with deeper analysis following." },
      { q: "Will our staff need technical skills to use the results?", a: "No. We design dashboards and reports for business users, and provide training so everyone feels comfortable." },
      { q: "Can you work with the tools we already use?", a: "Yes. We connect to common business systems and spreadsheets rather than asking you to start over." },
    ],
  },

  "cloud-infrastructure-and-automation": {
    heroTitle: "Cloud foundations that",
    heroHighlight: "run and scale themselves",
    heroText:
      "We design secure, cost-aware cloud environments and automate the routine work, so your systems stay fast, available and predictable.",
    heroImage: img("1558494949-ef010cbdcc31"),
    heroAlt: "Rows of servers in a data centre",
    logosSub: "Businesses whose systems stay online and affordable on cloud foundations we built.",
    uses: [
      { title: "Move to the cloud safely", text: "We plan and run the migration in stages, so your business keeps operating while systems move.", image: img("1544197150-b99a580bb7a8") },
      { title: "Automate releases and operations", text: "New versions ship automatically and consistently, so launches stop being stressful events.", image: img("1518770660439-4636190af475") },
      { title: "Stay online when it matters", text: "Systems recover quickly from failures and handle sudden spikes in demand.", image: img("1531297484001-80022131f5a1") },
      { title: "Keep costs under control", text: "Regular reviews cut waste and make cloud spending clear and predictable.", image: img("1504384308090-c894fdcc538d") },
    ],
    benefits: [
      { title: "Lower, predictable bills", text: "You pay for what you need, with clear visibility of where every pound goes." },
      { title: "Higher reliability", text: "Fewer outages and quick recovery keep customers and staff working." },
      { title: "Faster delivery", text: "Automation lets your teams release improvements in hours instead of weeks." },
      { title: "Stronger security", text: "Consistent protection and monitoring across every environment." },
    ],
    tools: [
      { title: "Cloud readiness assessment", text: "A clear view of what is ready to move, what to change first and what it will cost.", image: img("1550751827-4bd374c3f58b") },
      { title: "Cost savings review", text: "We find the unused and oversized resources quietly inflating your cloud bill.", image: img("1581094794329-c8112a89af12") },
      { title: "Resilience health report", text: "A plain-language check of how your systems cope with failures and busy periods.", image: img("1526374965328-7f61d4dc18c5") },
      { title: "Migration roadmap", text: "A phased plan with milestones, owners and risks, so everyone knows what happens next.", image: img("1517245386807-bb43f82c33c4") },
    ],
    stories: [
      { company: "Cobalt Payments", ...people.rachel, story: "Our checkout stayed up through our biggest sale ever. Releases that used to need a weekend now happen on a Tuesday afternoon." },
      { company: "Ridgeway Manufacturing", ...people.daniel, story: "We cut our cloud bill by a third after the review, and we finally know what everything we run is costing us." },
    ],
    faqs: [
      { q: "Which cloud providers do you work with?", a: "We work across the major providers and help you choose the best fit, or combine them where it makes sense." },
      { q: "Is moving to the cloud risky for our business?", a: "Not when it is planned well. We migrate in stages, test thoroughly and keep a fallback ready at every step." },
      { q: "Will moving to the cloud actually save money?", a: "Often, but only when set up properly. We model the costs first and keep optimising after the move." },
      { q: "What does automation mean in practice?", a: "Routine jobs like deployments, backups, scaling and security checks happen automatically, consistently and with a record of every change." },
      { q: "How do you keep our cloud environment secure?", a: "We apply strong access rules, encryption, monitoring and regular reviews from day one." },
      { q: "Can you look after our systems once they are live?", a: "Yes. We offer ongoing monitoring and support, or hand over to your team with training and documentation." },
      { q: "What if we already have a cloud setup?", a: "We start with an assessment and improve what exists, with no need to start from scratch." },
    ],
  },
};
