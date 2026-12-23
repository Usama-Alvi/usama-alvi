/**
 * ─────────────────────────────────────────────────────────────
 *  YOUR DETAILS — edit this one file to personalise the site.
 *  Everything marked  // ← replace  is placeholder copy.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  /** Shown in the giant hero word, header and footer */
  /** Full name, used in the header, titles and footer */
  name: "Muhammad Usama Alvi",
  /** Short name used for the giant hero word and "Hi, I'm …" */
  firstName: "Usama",
  lastName: "Alvi",
  role: "Senior UI/UX Designer",
  location: "Lahore, Pakistan",
  /** IANA time zone for the live clock, e.g. "Asia/Kolkata", "Europe/London" */
  timeZone: "Asia/Karachi",
  email: "osama.alvi.ua@gmail.com",
  available: true,
  /** Your live address. When you buy a domain, set NEXT_PUBLIC_SITE_URL in Vercel (see SEO-SETUP.md). */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://usama-alvi.vercel.app",

  /** One-line positioning used in the hero and SEO description */
  tagline: "designing calm products for complex problems.",
  description:
    "I help founders and product teams turn tangled ideas into apps, dashboards and websites that feel obvious to use.",

  /** "About me": how I decide. Each row reads "<pick> over <other>". */
  principles: [
    { pick: "Clarity", other: "cleverness", line: "If someone has to stop and work it out, the screen is not finished." },
    { pick: "Real content", other: "lorem ipsum", line: "Layouts get tested with the words and numbers people will actually see." },
    { pick: "Fewer steps", other: "more features", line: "Every extra tap has to earn its place, or it goes." },
    { pick: "Shipped", other: "perfect on paper", line: "I stay close to developers so the built product matches the design." },
  ],

  /** About statement. [spark] becomes an inline star. */
  statement:
    "I design products people understand on the first try, turning messy, complex problems into calm, clear interfaces [spark] that feel effortless.",
  bio: "I design products people actually enjoy using. From the first conversation to the final pixel, I turn messy problems into clear, calm interfaces for founders and teams around the world.", // ← replace

  socials: [
    { label: "LinkedIn", short: "IN", href: "https://www.linkedin.com/in/muhammadusamaalvi/" },
    { label: "Behance", short: "BE", href: "https://www.behance.net/usamaalvi" },
    { label: "Dribbble", short: "DR", href: "https://dribbble.com/usama75" },
  ],

  marquee: [
    "Product Design",
    "UX Research",
    "Design Systems",
    "Interaction Design",
    "Prototyping",
    "Web & Mobile",
  ],

  services: [
    {
      title: "Mobile Apps",
      body: "Onboarding, core flows and polish for iOS and Android apps.",
      tags: ["iOS", "Android", "Onboarding"],
    },
    {
      title: "Dashboards",
      body: "Dense data turned into clear views teams can act on daily.",
      tags: ["SaaS", "B2B tools", "Data UI"],
    },
    {
      title: "Websites",
      body: "Pages with clear structure that turn visitors into enquiries.",
      tags: ["Landing pages", "Marketing sites"],
    },
    {
      title: "Redesigns",
      body: "Fix the friction in live products, then refresh the look.",
      tags: ["UX fixes", "Visual refresh"],
    },
  ],

  process: [
    {
      word: "Discover",
      line: "First, I learn who it is for and what is really going wrong.",
      output: "A clear problem statement and research summary",
      steps: [
        { t: "Stakeholder interviews", d: "We agree on goals, limits and what success looks like." },
        { t: "User & market research", d: "I study your users and competitors to see what actually works." },
        { t: "Problem framing", d: "We pick the one question the design has to answer." },
      ],
    },
    {
      word: "Define",
      line: "Next, I turn what I learned into a clear plan.",
      output: "User flows, site map and success metrics",
      steps: [
        { t: "Journeys & flows", d: "Map the steps a person takes to get what they came for." },
        { t: "Information architecture", d: "Decide what goes on which screen, and why." },
        { t: "Success metrics", d: "Choose the numbers that prove the design is working." },
      ],
    },
    {
      word: "Design",
      line: "Then I design screens you can click through and test.",
      output: "Clickable prototype and a UI kit",
      steps: [
        { t: "Wireframes", d: "Rough layouts that are quick and cheap to change." },
        { t: "Visual language", d: "Type, colour and components that feel like one product." },
        { t: "Interactive prototypes", d: "Working flows to test with real users." },
      ],
    },
    {
      word: "Deliver",
      line: "Finally, I stay with the team until it ships, and after.",
      output: "Dev-ready files and a polished launch",
      steps: [
        { t: "Dev handoff", d: "Specs, tokens and states your developers can build from." },
        { t: "Design QA", d: "I review the build against the design as it comes together." },
        { t: "Iterate on real data", d: "Improve the product using what users really do." },
      ],
    },
  ],

  /** "At a glance" section */
  glance: {
    projects: 50, // shown as 50+
    startYear: 2020, // the year you started designing
    /** counted automatically from startYear to the current year */
    get years() {
      return new Date().getFullYear() - this.startYear;
    },
    clients: 30, // ← replace (shown as 30+)
    /** the 8 icon tiles (names must match an icon in components/home/industryIcons.tsx) */
    industries: ["Fintech", "Health", "E-commerce", "Real estate", "Education", "SaaS"], // ← replace
    /** a few other domains you have really worked in: shown in one plain sentence */
    moreIndustries: ["AI", "security", "logistics", "travel", "media"], // ← replace (shown as a plain sentence, keep it to a few honest ones)
    status: "Open to full-time roles and freelance projects",
    reply: "Usually replies within 24 hours",
  },

  tools: ["Figma", "Framer", "Miro", "Mural", "Claude", "ChatGPT"],
};

export type Site = typeof site;
export const fullName = site.name;
