/**
 * Single source of truth for every word, link and image on the site.
 * Edit this file; no component needs to be touched for content changes.
 */

const photo = (id: string, w = 1400) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const site = {
  name: "Lena Okoro",
  role: "Clarity & Content Coach",
  url: "https://lenaokoro.com",
  description:
    "Lena Okoro helps founders and creators build a clear point of view and a consistent content practice, without burnout.",
  email: "hello@lenaokoro.com",
  whatsapp: {
    number: "2348000000000", // international format, digits only
    display: "+234 800 000 0000",
    message: "Hello Lena, I would like to start a conversation about working together.",
  },
  location: "Lagos, working worldwide",
  hours: "Monday to Friday, 9am to 5pm WAT",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/lenaokoro" },
    { label: "Instagram", href: "https://www.instagram.com/lenaokoro" },
  ],
  /** Paste a Formspree, Getform or Basin URL to receive form submissions by email. Leave empty to fall back to WhatsApp / mailto. */
  forms: { endpoint: "" as string },
} as const;

export const images = {
  portrait: { src: photo("1598956066123-a6f006500ca4", 1200), alt: "Portrait of Lena Okoro" },
  workspace: { src: photo("1499750310107-5fef28a66643"), alt: "A quiet desk with a notebook, laptop and coffee" },
  writing: { src: photo("1455390582262-044cdead277a"), alt: "Hands writing in a notebook beside a cup of coffee" },
  session: { src: photo("1522202176988-66273c2fd55f"), alt: "Two people in conversation over laptops" },
} as const;

export const hero = {
  eyebrow: "Clarity & Content Coach",
  lead: "A clear point of view,",
  emphasis: "shared without burnout.",
  support:
    "I work with founders and creators who have plenty to say and too little time to say it well. Together we find the idea worth repeating, then build a rhythm you can keep.",
  cta: "Start a conversation",
  secondary: { label: "See how we work", href: "/work" },
  caption: "Currently booking for the next quarter",
} as const;

export const press = {
  label: "Words and work featured in",
  names: ["The Lagos Review", "Founders Weekly", "Studio Notes", "Meridian", "The Craft Quarterly"],
} as const;

export const about = {
  eyebrow: "Meet Lena",
  title: "Nine years of helping people say the true thing, simply.",
  paragraphs: [
    "I spent the first part of my career as an editor and brand strategist, shaping how companies speak. I learned that most communication problems are thinking problems: the message is not yet clear, so the content cannot be.",
    "Now I coach founders and creators one to one. We start with what you actually believe, then turn it into a practice that fits your real week, not an ideal one.",
  ],
  facts: [
    { value: "9 years", label: "in editorial and brand strategy" },
    { value: "140+", label: "founders and creators coached" },
    { value: "Lagos", label: "working with clients worldwide" },
  ],
} as const;

export const aboutPage = {
  title: "The person behind the practice",
  lead: "I believe good communication is mostly good thinking, made visible.",
  story: [
    "I began as a junior editor at a Lagos magazine, where my job was to cut other people's sentences in half. It taught me that clarity is rarely about better words. It is about knowing what you mean.",
    "I moved into brand strategy and spent six years helping companies find a voice they could stand behind. The best work always started the same way: a long conversation, a lot of listening, and one honest sentence at the end.",
    "In 2020 I began coaching founders and creators directly. Many were exhausted by the pressure to be everywhere. My work became about the opposite: choosing a position, building a calm rhythm, and trusting a smaller body of work to do more.",
  ],
  timeline: [
    { year: "2015", title: "Editor, The Lagos Review", text: "Learned the discipline of the cut." },
    { year: "2017", title: "Brand strategist", text: "Led positioning and voice for early-stage companies across Africa and Europe." },
    { year: "2020", title: "Began one-to-one coaching", text: "Left agency life to work directly with founders and creators." },
    { year: "2024", title: "The Clarity Method", text: "Formalised my approach into three engagements, taught to over 140 clients." },
  ],
  credentials: ["Editorial and brand strategy, 9 years", "Speaker, Founders Weekly Summit", "Certified professional coach (ICF)", "Guest lecturer in writing for business"],
} as const;

export const services = {
  eyebrow: "Work",
  title: "Three ways to work together",
  intro: "Each engagement is scoped in advance, with a clear start, a clear end and a clear outcome.",
  items: [
    {
      slug: "clarity-session",
      title: "Clarity Session",
      duration: "One 90-minute session",
      price: "$280",
      description: "A focused conversation to name your point of view, your audience and the one thing to say next.",
      long: [
        "Most people arrive with a dozen ideas and no order. In ninety minutes we sort them, find the one that carries the rest, and write it down in plain language.",
        "You leave with a short written summary you can use in your bio, your next post and your next conversation with a client.",
      ],
      forWho: ["Founders about to launch or relaunch", "Creators who feel scattered across topics", "Anyone who wants a sounding board before committing to more"],
      features: ["Pre-session questionnaire", "Written summary and next steps", "Two weeks of email follow-up"],
      process: [
        { title: "Questionnaire", text: "You answer a short set of questions so we start with substance." },
        { title: "The session", text: "A structured, unhurried conversation over video or in person." },
        { title: "Summary", text: "Within two days you receive your point of view in writing, with next steps." },
      ],
      outcomes: ["A one-sentence point of view", "A defined audience", "A clear first piece to publish"],
      message: "Hello Lena, I am interested in a Clarity Session.",
    },
    {
      slug: "voice-strategy-intensive",
      title: "Voice & Strategy Intensive",
      duration: "Four weeks, weekly sessions",
      price: "$1,600",
      description: "Define your positioning and voice, then build a content plan that suits your time and energy.",
      long: [
        "Over four weeks we move from belief to practice. We define your positioning, capture how you sound at your best, and design a content plan around the hours you genuinely have.",
        "You will write as we go. By the end you have a voice document, a plan and six pieces drafted with feedback.",
      ],
      forWho: ["Founders building a public presence", "Consultants who want inbound work", "Creators ready to turn an audience into a business"],
      features: ["Positioning and voice document", "Ninety-day content framework", "Feedback on your first six pieces"],
      process: [
        { title: "Week one: position", text: "We settle what you stand for, who it is for and why now." },
        { title: "Week two: voice", text: "We study your best writing and speech and define how you sound." },
        { title: "Week three: system", text: "We build a ninety-day framework around your real calendar." },
        { title: "Week four: publish", text: "We refine your first pieces and set the rhythm in motion." },
      ],
      outcomes: ["A written positioning and voice guide", "A realistic ninety-day plan", "Six pieces ready to publish"],
      message: "Hello Lena, I am interested in the Voice & Strategy Intensive.",
    },
    {
      slug: "content-partnership",
      title: "Content Partnership",
      duration: "Three months, ongoing",
      price: "$4,200",
      description: "Steady, hands-on support while you publish, with a sounding board you can rely on every week.",
      long: [
        "Publishing is where most plans meet reality. In a partnership I stay beside you for three months, editing your work, adjusting the plan and keeping the standard high.",
        "It suits people who already know what they want to say and want a steady hand while the habit forms.",
      ],
      forWho: ["Founders who have a plan but struggle to keep it", "Creators growing a newsletter or channel", "Leaders building a public voice for their company"],
      features: ["Fortnightly coaching calls", "Editing and direction on your content", "Monthly review of what is working"],
      process: [
        { title: "Kick-off", text: "We confirm goals, constraints and how you like to work." },
        { title: "Rhythm", text: "Fortnightly calls and rolling edits keep the work moving." },
        { title: "Monthly review", text: "We look at what resonated and adjust the plan." },
      ],
      outcomes: ["A publishing habit that holds", "Sharper, more distinctive writing", "A clear view of what your audience values"],
      message: "Hello Lena, I am interested in the Content Partnership.",
    },
  ],
} as const;

export const approach = {
  eyebrow: "Approach",
  title: "Three principles behind every engagement",
  items: [
    { title: "Clarity before content", text: "Publishing more rarely fixes an unclear message. We settle what you stand for first, so everything after is easier to write." },
    { title: "Systems over willpower", text: "A practice that depends on motivation will fail by March. We design routines around your real calendar and energy." },
    { title: "Less, said well", text: "A smaller body of considered work builds more trust than constant output. We aim for fewer pieces that sound unmistakably like you." },
  ],
} as const;

export const testimonials = {
  eyebrow: "Kind words",
  title: "What clients say",
  items: [
    { quote: "For two years I told people I was too busy to write. Lena showed me I had not decided what I wanted to say. Once I had, publishing became the easy part.", name: "Adaeze Nwosu", role: "Founder, Kora Health" },
    { quote: "She is precise without being rigid. Every session left me with fewer ideas and better ones.", name: "Tomás Herrera", role: "Independent consultant" },
    { quote: "I now publish twice a week and it no longer costs me my weekends. That alone was worth it.", name: "Imani Clarke", role: "Creator and newsletter writer" },
  ],
} as const;

export const faqs = [
  { q: "Who do you work with?", a: "Founders, independent professionals and creators who have expertise worth sharing and want a calmer, clearer way to share it." },
  { q: "Do you write content for me?", a: "No. I coach, edit and give direction, so the work stays in your voice and you keep the skill. If you need a ghostwriter, I will gladly recommend one." },
  { q: "How do sessions take place?", a: "Over video call, or in person in Lagos by arrangement. Sessions are recorded for your reference unless you prefer otherwise." },
  { q: "How quickly will I see results?", a: "Clarity often arrives in the first session. A visible change in audience and enquiries usually follows within eight to twelve weeks of steady publishing." },
  { q: "What if I am not sure which package fits?", a: "Begin with a Clarity Session. It stands on its own, and the fee is credited if you move on to a larger engagement within thirty days." },
] as const;

export const journal = {
  title: "Journal",
  lead: "Essays on clarity, voice and sustainable creative work.",
  posts: [
    {
      slug: "you-do-not-have-a-content-problem",
      title: "You do not have a content problem. You have a clarity problem.",
      excerpt: "Why posting more rarely helps, and the single question that fixes most stalled content.",
      category: "Clarity",
      date: "2026-11-18",
      readTime: "6 min read",
      image: { src: photo("1455390582262-044cdead277a"), alt: "Hands writing in a notebook" },
      sections: [
        { paragraphs: ["When someone tells me they struggle to create content, I rarely find a problem with their writing. I find a problem with their position. They have not decided what they believe, so each post starts from nothing."] },
        { heading: "The question to ask first", paragraphs: ["Before you write, ask: what do I think that most people in my field would not say? The answer need not be dramatic. It only needs to be true and specific.", "Once you can answer it in a sentence, ideas stop being scarce. Every client conversation, every mistake and every observation becomes a way to illustrate the same view."] },
        { heading: "Make it small, then repeat it", paragraphs: ["Write the sentence down and place it where you work. Test each piece of content against it. If it supports the view, publish. If it does not, leave it.", "That filter alone will cut your workload in half and improve what remains."] },
      ],
    },
    {
      slug: "a-content-rhythm-that-survives-a-busy-month",
      title: "A content rhythm that survives a busy month",
      excerpt: "Design for your worst week, not your best, and consistency becomes almost automatic.",
      category: "Systems",
      date: "2026-10-29",
      readTime: "5 min read",
      image: { src: photo("1434030216411-0b793f4b4173"), alt: "A tidy desk with a notebook and pen" },
      sections: [
        { paragraphs: ["Most content plans are built for an imaginary week with endless energy. Real weeks include travel, illness and client emergencies. A plan that cannot absorb them will break."] },
        { heading: "Set a minimum, not a target", paragraphs: ["Decide the smallest output you can maintain even in a terrible week. For many people it is one considered piece every ten days. That is your floor.", "Anything above the floor is a bonus. This removes the guilt that so often ends a habit."] },
        { heading: "Batch the thinking, not the writing", paragraphs: ["Capture ideas daily in one place, then choose and outline them in a single weekly session. Drafting becomes lighter when the thinking is already done."] },
      ],
    },
    {
      slug: "how-to-write-your-point-of-view",
      title: "How to write the first draft of your point of view",
      excerpt: "A simple three-paragraph exercise for finding what you actually believe.",
      category: "Voice",
      date: "2026-10-06",
      readTime: "7 min read",
      image: { src: photo("1486312338219-ce68d2c6f44d"), alt: "Typing on a laptop at a wooden desk" },
      sections: [
        { paragraphs: ["A point of view is not a slogan. It is a considered position on how your work should be done, and why."] },
        { heading: "Paragraph one: what is wrong", paragraphs: ["Describe what people in your field commonly get wrong. Be specific and fair. You are naming a problem, not mocking anyone."] },
        { heading: "Paragraph two: what you do instead", paragraphs: ["Explain your alternative and what it is based on. Use your own experience wherever you can."] },
        { heading: "Paragraph three: what changes", paragraphs: ["Describe what becomes possible for the person who adopts your approach. Keep it grounded and avoid promises you cannot keep."] },
      ],
    },
    {
      slug: "why-publishing-less-builds-more-trust",
      title: "Why publishing less can build more trust",
      excerpt: "Frequency is easy to measure and easy to overvalue. Here is what readers actually remember.",
      category: "Strategy",
      date: "2026-09-15",
      readTime: "5 min read",
      image: { src: photo("1456513080510-7bf3a84b82f8"), alt: "Stacked books beside an open notebook" },
      sections: [
        { paragraphs: ["People rarely remember how often you posted. They remember the one piece that changed how they saw something."] },
        { heading: "Depth compounds", paragraphs: ["A single thoughtful essay can work for years, sent to new clients and quoted by others. Ten rushed posts disappear within a week."] },
        { heading: "A better measure", paragraphs: ["Instead of counting output, count the conversations your work starts. A smaller number of meaningful replies is worth more than a large number of passive views."] },
      ],
    },
    {
      slug: "when-the-work-starts-to-feel-like-a-performance",
      title: "When the work starts to feel like a performance",
      excerpt: "On staying honest in public, and how to recover when sharing begins to feel hollow.",
      category: "Sustainability",
      date: "2026-08-25",
      readTime: "6 min read",
      image: { src: photo("1497366216548-37526070297c"), alt: "A calm, bright workspace" },
      sections: [
        { paragraphs: ["At some point many creators notice they are writing for approval rather than from conviction. The work becomes tiring because it is no longer theirs."] },
        { heading: "Return to the original question", paragraphs: ["Ask what you wanted to say before anyone was listening. Write that, privately first. Then decide what, if anything, to share."] },
        { heading: "Create room to be unfinished", paragraphs: ["Keep a private notebook where nothing is meant for publication. It is where honest ideas begin, and where your voice can rest."] },
      ],
    },
  ],
} as const;

export const resources = {
  title: "Resources",
  lead: "Practical tools I use with clients, free to request.",
  items: [
    { title: "The Point of View Worksheet", format: "PDF, 6 pages", tone: "forest", description: "A guided worksheet for finding and testing your central idea.", inside: ["Six reflection prompts", "A one-sentence position template", "A filter for future content"] },
    { title: "Ninety-Day Content Calendar", format: "Spreadsheet template", tone: "ink", description: "A realistic planner built around a minimum and a stretch goal.", inside: ["Monthly theme planner", "Weekly rhythm tracker", "A review page for each month"] },
    { title: "The Burnout-Proof Weekly Rhythm", format: "PDF checklist", tone: "sage", description: "A short routine for thinking, drafting and resting on a schedule.", inside: ["A sample week for three energy levels", "Warning signs to watch for", "A reset routine"] },
  ],
} as const;

export const newsletter = {
  title: "A short letter, twice a month",
  text: "One considered idea about clarity, voice or sustainable work. No noise, and you can leave at any time.",
} as const;

export const contact = {
  eyebrow: "Contact",
  title: "Start a conversation.",
  text: "Tell me a little about where you are and what you would like to change. I reply personally, usually within one working day.",
  note: "No obligation. If I am not the right fit, I will say so and point you to someone who is.",
} as const;

/* ---- Derived: do not edit ---- */

export type Service = (typeof services.items)[number];
export type Post = (typeof journal.posts)[number];

export const nav = [
  { label: "About", href: "/about" },
  {
    label: "Work",
    href: "/work",
    children: services.items.map((s) => ({ label: s.title, sub: s.duration, href: `/work/${s.slug}` })),
  },
  {
    label: "Journal",
    href: "/journal",
    children: journal.posts.slice(0, 3).map((p) => ({ label: p.title, sub: p.category, href: `/journal/${p.slug}` })),
  },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
] as const;

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
