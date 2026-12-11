/**
 * All page copy for Muniba Javed's site.
 *
 * SOURCE: "Muniba LinkedIn Portfolio.docx" (supplied 2026-12-11).
 * Facts, figures, services and client details come ONLY from that document.
 * Headlines are light editorial rewrites of its wording.
 * Anything the document does not cover is marked PLACEHOLDER and must be
 * supplied by the client. Never fill these gaps with invented content.
 */
import type { ClientProfile, ImageAsset, ResultStat, ServiceGroup } from "@/types";

export const about = {
  name: "Muniba Javed",
  role: "LinkedIn management for founders and operators",
  intro:
    "I manage LinkedIn for founders and operators who have real expertise to share but no time to plan, write, post and follow up every week.",
  clientsSummary:
    "My clients work in very different fields. They include the founder of a LinkedIn strategy and personal branding agency, an AI trainer serving companies in the US and Canada, a facilities management tech company whose platform runs in hospitals and airports across the GCC, a subscription consultancy for DTC brands, and the co-founder of a relationship-tech startup.",
  closing:
    "If you're starting a profile from scratch or trying to get more from one you already post on, I'll build the system and run it with you.",
};

export const industries = [
  "Personal branding",
  "AI training",
  "Facilities management tech",
  "DTC subscription commerce",
  "Relationship tech",
];

export const headlineStats: ResultStat[] = [
  { value: "193% & 221%", label: "Impression growth across client accounts, vs. the previous 90 days" },
  { value: "65%", label: "Follower growth in 90 days on a client profile" },
  { value: "3,500+", label: "Impressions on standout posts in AI training and facilities management" },
  { value: "3.22%", label: "Engagement rate held on a startup founder's account" },
];

export const resultDetails = [
  {
    title: "Reach",
    body: "Impressions grew by 193% and 221% across client accounts I manage, compared with the previous 90 days.",
  },
  { title: "Audience growth", body: "Followers grew by 65% in 90 days on a client profile." },
  {
    title: "Standout posts",
    body: "Individual posts passed 3,500 impressions for clients in AI training and facilities management.",
  },
  {
    title: "Engagement",
    body: "A startup founder's account held a 3.22% engagement rate, and its followers grew by 9.3% in a week.",
  },
];

export const serviceGroups: ServiceGroup[] = [
  {
    slug: "strategy",
    title: "Strategy & planning",
    summary: "A clear plan for what to say, to whom, and when.",
    items: [
      {
        title: "Content strategy",
        body: "Content strategy built on themes specific to each client's industry and buyers.",
      },
      {
        title: "Content calendars",
        body: "Content calendars that track copy, visuals, posting times and approvals in one place.",
      },
    ],
  },
  {
    slug: "content",
    title: "Writing & publishing",
    summary: "Posts that sound like you, published on schedule.",
    items: [
      {
        title: "Post writing",
        body: "Post writing in the client's own voice, from first draft to publishing.",
      },
    ],
  },
  {
    slug: "growth",
    title: "Outreach & engagement",
    summary: "Getting in front of the people you want to reach.",
    items: [
      {
        title: "Connection outreach",
        body: "Connection outreach to ICP lead lists, with weekly limits tracked to keep the account safe.",
      },
      {
        title: "Engagement comments",
        body: "Daily engagement comments on posts from the people the client wants to reach.",
      },
      {
        title: "Event outreach",
        body: "Event outreach to speakers and attendees at relevant conferences.",
      },
    ],
  },
  {
    slug: "reporting",
    title: "Reporting",
    summary: "Knowing what worked, and why.",
    items: [
      {
        title: "Weekly performance reports",
        body: "Weekly performance reports covering impressions, engagement rate, reach and followers, with a short note on what worked and why.",
      },
    ],
  },
];

export const clients: ClientProfile[] = [
  {
    name: "Umair Shahzad",
    industry: "Personal Branding",
    description:
      "Founder of Soch Catalyst and Signal House: LinkedIn strategy and personal branding for founders and executives who want to build authority and generate inbound leads.",
    linkedin: "https://www.linkedin.com/in/consult-with-umair/",
  },
  {
    name: "Ayda Ahmed",
    industry: "SaaS / Relationship Tech",
    description:
      "Co-Founder of Backbook: a relationship app that tracks who you've met and tells you who to follow up with each day.",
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

/**
 * Screenshots from the portfolio document. Captions describe only what the
 * image shows; the document does not say which client each chart belongs to,
 * so charts are deliberately not attributed.
 */
export const analyticsCharts: ImageAsset[] = [
  {
    src: "/images/results/impressions-growth-193.png",
    width: 643,
    height: 565,
    alt: "LinkedIn content performance chart: 12,895 impressions, up 193% vs. the prior 90 days.",
    caption: "Impressions: +193% vs. prior 90 days",
  },
  {
    src: "/images/results/impressions-growth-221.png",
    width: 750,
    height: 660,
    alt: "LinkedIn content performance chart: 21,204 impressions, up 221% vs. the prior 90 days.",
    caption: "Impressions: +221% vs. prior 90 days",
  },
  {
    src: "/images/results/follower-growth-65.png",
    width: 654,
    height: 582,
    alt: "LinkedIn follower growth chart: 3,608 total followers, up 65% vs. the prior 90 days.",
    caption: "Followers: +65% vs. prior 90 days",
  },
  {
    src: "/images/results/follower-growth-21.png",
    width: 772,
    height: 670,
    alt: "LinkedIn follower growth chart: 2,844 total followers, up 21% vs. the prior 90 days.",
    caption: "Followers: +21% vs. prior 90 days",
  },
];

export const topPosts: ImageAsset[] = [
  {
    src: "/images/results/top-posts-facilities-management.png",
    width: 889,
    height: 760,
    alt: "Jay Varman's LinkedIn posts with impression counts: 3,545, 1,331, 1,215 and 1,162.",
    caption: "Facilities management tech: top post at 3,545 impressions",
  },
  {
    src: "/images/results/top-posts-ai-training.png",
    width: 1087,
    height: 634,
    alt: "Navin Ramharak's LinkedIn posts with impression counts: 3,558 and 2,002.",
    caption: "AI training: top posts at 3,558 and 2,002 impressions",
  },
];

export const weeklyReportSample: ImageAsset = {
  src: "/images/results/weekly-report-sample.png",
  width: 1009,
  height: 733,
  alt: "Sample weekly LinkedIn performance dashboard showing 1,958 impressions, a 3.22% engagement rate, 760 members reached and 1,775 followers, with a written weekly summary.",
  caption: "A sample weekly report: key metrics plus a short note on what worked",
};
