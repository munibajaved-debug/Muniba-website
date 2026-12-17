/**
 * All page copy for Muniba Javed's site.
 *
 * SOURCES:
 * - "Muniba Javed_ Website Copy.docx" (supplied 2026-12-16): approved wording for every page.
 * - "Muniba LinkedIn Portfolio (1).docx" (supplied 2026-12-16): facts, figures and screenshots.
 * Use the approved wording as written. Anything neither document covers is
 * marked PLACEHOLDER and must be supplied by the client. Never invent content.
 */
import type { ClientProfile, ImageAsset, ResultStat, ServiceGroup, TextBlock } from "@/types";

/* ------------------------------------------------------------------ Home */

export const home = {
  lead: "I run LinkedIn for founders and operators who have real expertise to share but can’t give up hours every week to plan, write, post and follow up. You bring the knowledge, and I handle everything it takes to get it in front of the right people.",
  proof:
    "Helped grow a founder from 2,000 to 35,000 followers and 3.6 million+ post views, and into Favikon’s global Top 200 Voices in Venture Capital.",
  note: "starting from zero, or already posting",
  sticker: "Your LinkedIn manager",
  marquee: [
    "Content strategy",
    "Ghostwriting",
    "Content calendars",
    "Connection outreach",
    "Engagement comments",
    "Event outreach",
    "Weekly performance reports",
  ],
  clientsSummary:
    "My clients include an AI trainer working with companies across the US and Canada, a facilities management tech company whose platform runs in hospitals and airports across the GCC, a subscription consultancy for DTC brands, a relationship-tech startup, and the founder of a LinkedIn branding agency. Their industries have almost nothing in common, but they all had the same problem: plenty worth saying on LinkedIn and no time to say it consistently.",
  /** The five client fields named in `clientsSummary`, as a list for the Home card. */
  fields: [
    { title: "AI training", detail: "Companies across the US and Canada" },
    { title: "Facilities management tech", detail: "Hospitals and airports across the GCC" },
    { title: "DTC subscription commerce", detail: "A subscription consultancy for DTC brands" },
    { title: "Relationship tech", detail: "An early-stage relationship-tech startup" },
    { title: "Personal branding", detail: "The founder of a LinkedIn branding agency" },
  ],
  fieldsNote: "plenty to say, no time to say it",
  featured:
    "I worked with Umair Shahzad, a startup professional and venture builder in Pakistan, to build his personal brand on LinkedIn. His audience grew from around 2,000 to 35,000 followers, his posts passed 3.6 million views, and his top five posts each reached more than 110,000 impressions. In May 2025, Favikon ranked him #89 among the Top 200 most influential Voices in Venture Capital on LinkedIn worldwide, and #5 in Venture Capital in Pakistan. In October 2025, New in Asia named him one of the 10 Top Voices You Should Follow in Pakistan.",
  resultsBody:
    "These screenshots come straight from LinkedIn’s own analytics for two accounts I manage, comparing the last 90 days with the 90 days before.",
  ctaTitle: "Want a LinkedIn presence that doesn’t depend on your free time?",
  ctaBody:
    "Whether you’re starting a profile from scratch or want more from one you already post on, I’ll build the system and run it every week. You approve what goes out, and I take care of the rest.",
};

export const homeStats: ResultStat[] = [
  { value: "2K → 35K", label: "Followers on a founder’s profile, with 3.6 million+ post views" },
  { value: "#89", label: "Ranked among the Top 200 Voices in Venture Capital on LinkedIn worldwide by Favikon" },
  { value: "160K+", label: "Impressions on a single post" },
  { value: "193% & 221%", label: "Growth in impressions on two client accounts, compared with the previous 90 days" },
];

/* ----------------------------------------------------------------- About */

export const about = {
  lead: "I’ve spent years writing for founders and working alongside them. Now I run their LinkedIn: the strategy, the writing, the outreach and the weekly numbers, so they can stay focused on the work they’re known for. One of them is now ranked among the top 100 Voices in Venture Capital on LinkedIn worldwide.",
  clientsSummary:
    "In a single week I might write about hospital maintenance schedules, AI training budgets, subscription retention and early-stage startup life. Each client gets their own research, themes and voice, because a facilities director’s buyers and a DTC founder’s buyers care about very different things. What they all have in common is expertise worth sharing and no time to share it every week.",
  story: [
    "My background is in mass and media communication, and I’ve been writing professionally since 2019: web copy, research pieces and blogs, then LinkedIn content for a social networking platform. In 2024 I moved into personal branding full time, working with Umair Shahzad, a venture builder in Pakistan. Together we grew his LinkedIn from around 2,000 to 35,000 followers and more than 3.6 million post views. Favikon went on to rank him #89 among the Top 200 Voices in Venture Capital on LinkedIn worldwide, and New in Asia named him one of the 10 Top Voices to follow in Pakistan.",
    "I’ve also worked on the operations side of a consulting company, directly with its founders on clients, invoicing and team coordination. That’s why I run LinkedIn like an operation, with calendars, trackers and weekly reports, and nothing sits waiting on you longer than it has to.",
    "My view of LinkedIn is simple. The posts that work come from what a person actually knows and has done, written clearly and published consistently. My job is to find those things in your work, put them into words that sound like you, and get them in front of the people you want to reach.",
    "I’m based in Rawalpindi, Pakistan, and work remotely with clients in North America, the Gulf and Australia.",
  ],
  processBody:
    "Whether you’re starting a profile from scratch or want more from one you already post on, the process is the same, and you stay in control of everything that goes out under your name.",
  ctaBody:
    "Tell me where your profile is today and where you want it to be. I’ll tell you honestly how I’d approach it, whether or not we end up working together.",
};

export const industries = [
  "Personal branding",
  "AI training",
  "Facilities management tech",
  "DTC subscription commerce",
  "Relationship tech",
];

export const processSteps: TextBlock[] = [
  {
    title: "Getting to know you",
    body: "We start with a call about your work, your buyers and what you want LinkedIn to do for you. I review your profile and past posts to learn how you sound.",
  },
  {
    title: "Planning",
    body: "I build content themes around your expertise and a calendar that shows exactly what goes out and when.",
  },
  {
    title: "Writing & publishing",
    body: "I draft every post in your voice. You approve or edit it, and I publish on schedule.",
  },
  {
    title: "Growing & reporting",
    body: "I run outreach and engagement around your posts, and send a weekly report on what’s working and what we’ll change.",
  },
];

/* -------------------------------------------------------------- Services */

export const services = {
  lead: "From the plan behind your posts to the report that shows what they achieved, I run the whole thing myself. That means one person who knows your account fully, and no handoffs between freelancers.",
  reportBody:
    "Every week you get a one-page dashboard with your key numbers, how they compare with the week before, and a short summary of which post carried the week and why. You never have to log in to LinkedIn analytics to see how things are going.",
  ctaBody:
    "Tell me a little about you and your LinkedIn, and I’ll suggest where we’d start. There are no long forms and no pressure to sign up.",
};

export const serviceGroups: ServiceGroup[] = [
  {
    slug: "strategy",
    // PLACEHOLDER: temporary Unsplash stock (Walls.io), replace with Muniba's own photo before launch.
    thumbnail: {
      src: "/images/services/strategy.jpg",
      width: 1800,
      height: 1200,
      alt: "Planner page with “Content strategy” handwritten under Friday",
    },
    thumbnailLabel: "Planner and notebook on a desk, content plan in progress",
    title: "Strategy & planning",
    summary: "A clear plan for what you’ll say, who it’s for and when it goes out.",
    cardBody:
      "A clear plan for what you’ll say, who it’s for and when it goes out, built around your industry and your buyers.",
    tags: ["Content strategy", "Content calendars"],
    items: [
      {
        title: "Content strategy",
        body: "Content themes built around your expertise, your industry and the buyers you want to reach, so you’re never posting just to fill a slot.",
      },
      {
        title: "Content calendars",
        body: "A shared calendar that tracks every post’s copy, visuals, approval status and posting time in your time zone, so you can see the whole plan at a glance.",
      },
    ],
  },
  {
    slug: "content",
    // PLACEHOLDER: temporary Unsplash stock (Blake Wisz), replace with Muniba's own photo before launch.
    thumbnail: {
      src: "/images/services/content.jpg",
      width: 1800,
      height: 1200,
      alt: "Overhead view of hands typing on a laptop",
    },
    thumbnailLabel: "Writing a post on a laptop",
    title: "Writing & publishing",
    summary: "Posts that sound like you, published on schedule.",
    cardBody:
      "Posts written in your voice, approved by you, and published on schedule without you having to chase anything.",
    tags: ["Ghostwriting", "Publishing"],
    items: [
      {
        title: "Post writing",
        body: "Posts written in your voice, drawn from your real experience and opinions. You review every draft, and I handle the edits and publishing.",
      },
    ],
  },
  {
    slug: "growth",
    // PLACEHOLDER: temporary Unsplash stock (Jakob Dalbjörn), replace with Muniba's own photo before launch.
    thumbnail: {
      src: "/images/services/growth.jpg",
      width: 1800,
      height: 1200,
      alt: "A crowded indoor event in a hall with arched windows",
    },
    thumbnailLabel: "People talking at a conference or networking event",
    title: "Outreach & engagement",
    summary: "Getting your posts in front of the people you want to reach.",
    cardBody:
      "Connection requests, comments and conference outreach that put you in front of the people you actually want to reach.",
    tags: ["Connection outreach", "Engagement comments", "Event outreach"],
    items: [
      {
        title: "Connection outreach",
        body: "Connection requests to a researched list of your ideal clients and peers, kept within safe weekly limits to protect your account.",
      },
      {
        title: "Engagement comments",
        body: "Thoughtful daily comments on posts from your buyers and peers, so they know your name before your content reaches them.",
      },
      {
        title: "Event outreach",
        body: "Outreach to speakers and attendees at the conferences you attend or follow, before and after the event.",
      },
    ],
  },
  {
    slug: "reporting",
    // PLACEHOLDER: temporary Unsplash stock (Luke Chesser), replace with Muniba's own photo before launch.
    thumbnail: {
      src: "/images/services/reporting.jpg",
      width: 1800,
      height: 1200,
      alt: "Analytics charts and metrics on a laptop screen",
    },
    thumbnailLabel: "Analytics charts on a laptop screen",
    title: "Reporting",
    summary: "Knowing what worked, and why.",
    cardBody: "A short weekly report showing what moved, what didn’t and what we’ll change next.",
    tags: ["Weekly performance reports"],
    items: [
      {
        title: "Weekly performance reports",
        body: "Your impressions, engagement rate, reach, follower growth, connection requests and comments every week, with a short note in plain English on what worked and what we’ll change.",
      },
    ],
  },
];

export const fit: TextBlock[] = [
  {
    title: "Starting from scratch",
    body: "You’ve barely posted, or you haven’t started at all. I’ll set up your profile, find your themes and your voice, and build a steady posting rhythm from the first week.",
  },
  {
    title: "Already posting",
    body: "You post, but not consistently, or the results haven’t matched the effort. I’ll review what’s worked so far, sharpen your themes and voice, and add the outreach and reporting that turn posts into real conversations.",
  },
];

/* --------------------------------------------------------------- Results */

export const results = {
  lead: "Every figure on this page comes from LinkedIn’s own analytics for client accounts I manage, or from published third-party rankings. Unless a section says otherwise, comparisons are with the previous 90 days.",
  analyticsBody: "Unedited screenshots from LinkedIn analytics for client accounts.",
  postsBody:
    "Three clients, and the same thing behind every strong post: a real decision, a real event or a real number their audience recognised.",
  ctaBody:
    "Every account on this page started with one conversation about where the client was and where they wanted to be. Let’s have yours.",
};

/** Featured case study: Umair Shahzad. */
export const caseStudy = {
  intro:
    "Umair Shahzad is a startup professional and venture builder in Pakistan. When we started working together in 2024, he had around 2,000 followers and no consistent presence on LinkedIn.",
  approach:
    "I built his personal brand around the Pakistani startup and venture ecosystem: lists of founders worth knowing, stories from everyday Pakistani business, and clear opinions on topics his audience was already discussing, such as freelancing platforms and local entrepreneurship. Alongside the content, I managed a Toyota-branded campaign and secured media features for him.",
  stats: [
    { value: "2K → 35K", label: "Followers" },
    { value: "3.6M+", label: "Post views" },
    { value: "162,861", label: "Impressions on his top post" },
    { value: "#89", label: "Favikon Top 200 Voices in Venture Capital, worldwide" },
  ] satisfies ResultStat[],
  recognition: [
    "Ranked #89 among the Top 200 most influential Voices in Venture Capital on LinkedIn worldwide, #5 in Venture Capital in Pakistan and #101 on LinkedIn in Pakistan (Favikon, May 2025)",
    "Named one of the 10 Top Voices You Should Follow in Pakistan (New in Asia, October 2025)",
    "Best LinkedIn Content Creator, Digital Youth Awards",
    "Featured in Top in Pakistan",
  ],
};

export const caseStudyImages = {
  ranking: {
    src: "/images/results/umair-favikon-ranking.jpg",
    width: 822,
    height: 986,
    alt: "Favikon ranking card for Umair Shahzad, startup professional and venture builder in Pakistan: #89 among the Top 200 most influential Voices in Venture Capital on LinkedIn worldwide, #5 in Venture Capital Pakistan, #101 on LinkedIn Pakistan, May 18, 2025.",
    caption: "Favikon ranking, May 2025",
  },
  topPosts: {
    src: "/images/results/umair-top-posts.jpg",
    width: 1318,
    height: 1546,
    alt: "Umair Shahzad's top performing LinkedIn posts: 162,861, 150,402, 137,645, 126,200 and 111,119 impressions, with 73 to 142 comments each.",
    caption: "His top five posts each passed 110,000 impressions, with 73 to 142 comments each.",
  },
  feature: {
    /* Banner cropped from the portfolio's screenshot of the article (newinasia.com, October 9, 2025). */
    src: "/images/results/umair-new-in-asia-banner.jpg",
    width: 1390,
    height: 984,
    alt: "New in Asia Top Voices Series banner: portraits of ten LinkedIn voices, including Umair Shahzad, under the title 10 Top Voices You Should Follow in Pakistan (2025).",
    caption: "New in Asia: 10 Top Voices You Should Follow in Pakistan, October 2025",
  },
} satisfies Record<string, ImageAsset>;

export const resultNotes: TextBlock[] = [
  {
    title: "Reach",
    body: "Impressions grew 193% and 221% on two accounts through consistent weekly posting around a few clear themes each client’s buyers care about.",
  },
  {
    title: "Audience growth",
    body: "Followers grew 65% in 90 days on one profile, helped by daily comments and targeted connection outreach alongside the posts.",
  },
  {
    title: "Standout posts",
    body: "The posts that passed 3,500 impressions were built on something specific the client had seen or done, from a facilities maintenance decision to a company’s AI spending policy.",
  },
  {
    title: "Engagement",
    body: "A startup founder’s account held a 3.22% engagement rate in a week when its followers grew 9.3%, led by a personal post about her first two weeks building a new product.",
  },
];

export const resultsStats: ResultStat[] = [
  { value: "2K → 35K", label: "Followers on a founder’s profile" },
  { value: "#89", label: "Favikon Top 200 Voices in Venture Capital, worldwide" },
  { value: "193% & 221%", label: "Impression growth on two client accounts in 90 days" },
  { value: "65%", label: "Follower growth in 90 days on a client profile" },
  { value: "3.22%", label: "Weekly engagement rate on a startup founder’s account" },
];

export const clientSnapshots: TextBlock[] = [
  {
    title: "Jay Varman, facilities management tech",
    body: "Jay’s buyers run hospitals, airports and government sites, so his content had to speak to operations and procurement teams, not marketers. I built a library of themes around the real problems those teams face, such as equipment downtime, platform adoption and compliance audits. I also ran connection outreach to facilities leaders across the GCC. His post on a common maintenance decision new facility managers face reached 3,545 impressions.",
  },
  {
    title: "Navin Ramharak, AI training",
    body: "Navin trains companies across the US and Canada to use AI well. His strongest posts took a real company decision about AI, such as a spending cap or a ban, and explained what other businesses should learn from it. Two of those posts reached 3,558 and 2,002 impressions, and his followers grew 21% over 90 days.",
  },
  {
    title: "Ayda Ahmed, relationship tech",
    body: "Ayda was building a new product and wanted to share the journey as it happened. Her post about the first two weeks of building Backbook carried her week, with 662 views and more than half of that week’s engagement, and her new followers rose 26.9%.",
  },
];

/* --------------------------------------------------------------- Clients */

export const clients: ClientProfile[] = [
  {
    name: "Umair Shahzad",
    industry: "Personal Branding / Venture Capital",
    description:
      "Founder of Soch Catalyst, a LinkedIn strategy and personal branding agency for founders and executives. Ranked #89 among Favikon’s Top 200 Voices in Venture Capital on LinkedIn worldwide.",
    linkedin: "https://www.linkedin.com/in/consult-with-umair/",
  },
  {
    name: "Ayda Ahmed",
    industry: "SaaS / Relationship Tech",
    description:
      "Co-founder of Backbook: a relationship app that tracks who you’ve met and tells you who to follow up with each day.",
    linkedin: "https://www.linkedin.com/in/ayda-ahmed/",
  },
  {
    name: "Navin Ramharak",
    industry: "AI Training",
    description:
      "Founder of Build With Nav: hands-on AI training and fractional AI strategy for companies in the US and Canada.",
    linkedin: "https://www.linkedin.com/in/navin-ramharak/",
  },
  {
    name: "Jay Varman",
    industry: "Facilities Management Tech",
    description:
      "Director of Operations at Auberon Technology: maker of Optima ISFM, a smart facilities management platform used by hospitals, airports, utilities and government sites across the GCC and South-East Asia.",
    linkedin: "https://www.linkedin.com/in/jay-varman-64424827/",
  },
  {
    name: "Erica Hale",
    industry: "DTC / Subscription Commerce",
    description:
      "Founder of Nirvana Marketing: a subscription revenue consultancy that helps consumable DTC brands grow subscriber acquisition and retention.",
    linkedin: "https://www.linkedin.com/in/nirvanaerica/",
  },
];

/* ----------------------------------------------------------- Screenshots */

/**
 * LinkedIn analytics screenshots. The portfolio does not say which client each
 * chart belongs to, so charts are deliberately not attributed.
 */
export const analyticsCharts: ImageAsset[] = [
  {
    src: "/images/results/impressions-growth-193.png",
    width: 643,
    height: 565,
    alt: "LinkedIn content performance chart: 12,895 impressions, up 193% vs. the prior 90 days.",
    caption: "Impressions up 193% vs. the previous 90 days",
  },
  {
    src: "/images/results/impressions-growth-221.png",
    width: 750,
    height: 660,
    alt: "LinkedIn content performance chart: 21,204 impressions, up 221% vs. the prior 90 days.",
    caption: "Impressions up 221% vs. the previous 90 days",
  },
  {
    src: "/images/results/follower-growth-65.png",
    width: 654,
    height: 582,
    alt: "LinkedIn follower growth chart: 3,608 total followers, up 65% vs. the prior 90 days.",
    caption: "Followers up 65% vs. the previous 90 days (3,608 total)",
  },
  {
    src: "/images/results/follower-growth-21.png",
    width: 772,
    height: 670,
    alt: "LinkedIn follower growth chart: 2,844 total followers, up 21% vs. the prior 90 days.",
    caption: "Followers up 21% vs. the previous 90 days (2,844 total)",
  },
];

/** Home page captions for the first two charts. */
export const homeChartCaptions = [
  "Client account: impressions up 193% in 90 days",
  "Client account: impressions up 221% in 90 days",
];

export const topPosts: ImageAsset[] = [
  {
    ...caseStudyImages.topPosts,
    caption: "Umair Shahzad, venture capital: five posts above 110,000 impressions, the highest at 162,861",
  },
  {
    src: "/images/results/top-posts-facilities-management.png",
    width: 889,
    height: 760,
    alt: "Jay Varman's LinkedIn posts with impression counts: 3,545, 1,331, 1,215 and 1,162.",
    caption: "Jay Varman, facilities management tech: up to 3,545 impressions on a single post",
  },
  {
    src: "/images/results/top-posts-ai-training.png",
    width: 1087,
    height: 634,
    alt: "Navin Ramharak's LinkedIn posts with impression counts: 3,558 and 2,002.",
    caption: "Navin Ramharak, AI training: up to 3,558 impressions on a single post",
  },
];

export const weeklyReportSample: ImageAsset = {
  src: "/images/results/weekly-report-sample.png",
  width: 1009,
  height: 733,
  alt: "Sample weekly LinkedIn performance dashboard showing 1,958 impressions, a 3.22% engagement rate, 760 members reached and 1,775 followers, with a written weekly summary.",
  caption: "A real weekly report from a client account",
};

/* --------------------------------------------------------------- Contact */

export const contact = {
  lead: "Tell me where your profile is today and where you’d like it to be. You’ll hear back from me directly, not from an assistant or an agency inbox.",
  location: "Based in Pakistan (GMT+5), working with clients in North America, the Gulf and Australia.",
  template: [
    "Hi Muniba, I’m [your name], [your role] at [your company].",
    "My LinkedIn: [profile link]",
    "Right now I’m [not posting at all / posting but not seeing results].",
    "I want to reach [who you want to reach] so that [what you want from LinkedIn: clients, investors, hires, speaking invites].",
  ].join("\n"),
  nextSteps: [
    "I reply within one working day with a few questions about your work and your goals.",
    "We have a 20-minute call to see whether we’re a good fit, with no pitch and no pressure.",
    "You get a short plan showing how I’d approach your profile, whether or not we end up working together.",
  ],
};
