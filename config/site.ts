import {
  bannerClientConfig,
  footerClientConfig,
  personalClientConfig,
  siteUrl,
  trazoColophonConfig as trazoColophon,
} from "@/config/site-client";
import { socialsConfig } from "@/config/socials";
import type {
  AboutGreetings,
  AboutItem,
  FooterConfig,
  PortfolioConfig,
  TrazoColophonConfig,
} from "@/config/types";
import { FaCertificate, FaMicrosoft, FaUniversity } from "react-icons/fa";
import { SiCoursera } from "react-icons/si";

export const aboutGreetings: AboutGreetings = {
  morning: "Good morning!",
  afternoon: "Good afternoon!",
  evening: "Good evening!",
};

export const aboutItems: AboutItem[] = [
  {
    id: "build",
    lead: "What I build",
    illustration: "browser",
    body: "LLM features that run in production: RAG search, agents that call real tools, and the Python backends, crons and crawlers that keep them fed.",
  },
  {
    id: "share",
    lead: "What I care about",
    illustration: "notebook",
    body: "the boring parts. Monitoring, re-indexing, alerting and data fixes are what keep an AI feature working after the demo.",
  },
  {
    id: "learn",
    lead: "How I work",
    illustration: "plane",
    body: "with Claude Code and custom skills every day, shipping small and often, then watching what breaks.",
  },
];

export const footerConfig: FooterConfig = footerClientConfig;

export const trazoColophonConfig: TrazoColophonConfig = trazoColophon;

export const siteConfig: PortfolioConfig = {
  meta: {
    url: siteUrl,
    title: "Aayu Sehgal — AI Full-Stack Engineer",
    titleTemplate: "%s | Aayu Sehgal",
    shortTitle: "Aayu Sehgal",
    description:
      "Aayu Sehgal is an AI full-stack engineer who builds RAG search, agentic Slack bots, and the Python backends and pipelines behind them.",
    keywords: [
      "Aayu Sehgal",
      "AI Engineer",
      "Full-Stack Engineer",
      "RAG",
      "LLM",
      "AI Agents",
      "Python",
      "FastAPI",
      "Next.js",
      "India",
    ],
    authors: [{ name: "Aayu Sehgal", url: siteUrl }],
    creator: "Aayu Sehgal",
    publisher: "Aayu Sehgal",
    classification: "Portfolio",
    category: "technology",
    locale: "en_US",
    ogImage: {
      url: "/opengraph-image?v=3",
      width: 1200,
      height: 630,
      alt: "Aayu Sehgal, AI full-stack engineer",
    },
    twitterCreator: "@sehgalaayuu",
    icon: "/favicon.svg",
    appleIcon: "/apple-touch-icon.png",
    googleVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "",
    manifest: {
      name: "Aayu Sehgal — AI Full-Stack Engineer",
      short_name: "Aayu",
      description: "Aayu Sehgal, AI full-stack engineer.",
      start_url: "/",
      display: "standalone",
      background_color: "#fafafa",
      theme_color: "#18181b",
      icons: [
        {
          src: "/favicon.ico",
          sizes: "any",
          type: "image/x-icon",
        },
        {
          src: "/android-chrome-192x192.png",
          sizes: "192x192",
          type: "image/png",
        },
        {
          src: "/android-chrome-512x512.png",
          sizes: "512x512",
          type: "image/png",
        },
      ],
    },
    robots: {
      rules: {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      sitemap: `${siteUrl}/sitemap.xml`,
    },
    sitemap: [
      { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    ],
  },
  personal: personalClientConfig,
  sectionOrder: [
    "projects",
    "search",
    "experience",
    "education",
    "skills",
    "about",
    "blog",
    "socials",
    "github",
    "certifications",
  ],
  sectionFlags: {
    socials: true,
    skills: true,
    components: false,
    about: true,
    testimonials: false,
    projects: true,
    bookmarks: false,
    bookshelf: false,
    certifications: true,
    insights: false,
    sponsors: false,
    experience: true,
    education: true,
    search: true,
    blog: true,
    services: false,
    workflow: false,
    github: true,
    contact: false,
  },
  banner: bannerClientConfig,
  about: {
    title: "Hello there !",
    body: aboutItems.map(({ lead, body }) => `${lead} ${body}`).join(" "),
  },
  services: {
    title: "What I build best",
    items: [
      "Founder-led SaaS MVPs with auth, onboarding, payments, dashboards, and admin tools.",
      "Internal tools and back-office workflows that need clear roles, clean data models, and fast delivery.",
      "Next.js products that need one strong feature shipped or a messy flow rebuilt without overengineering.",
    ],
  },
  workflow: {
    title: "How I run a project",
    items: [
      {
        label: "Scope",
        description:
          "We agree on one core workflow, fixed deliverables, and what is explicitly out of scope.",
        icon: "scope",
      },
      {
        label: "Communication",
        description:
          "You get short async updates, working demos, and clear blockers instead of vague progress.",
        icon: "communication",
      },
      {
        label: "Handoff",
        description:
          "I ship clean code, deployment support, and next-step recommendations after the first release.",
        icon: "handoff",
      },
    ],
  },
  contact: {
    title: "Follow the build, not just the launch",
    description:
      "On X, I share product progress, technical decisions, failed ideas, and the lessons that only appear after shipping.",
    pricing: [
      {
        label: "Minimum engagement",
        value: "$700",
        note: "A good fit for smaller scoped builds, feature sprints, or setup work.",
      },
      {
        label: "Typical MVP range",
        value: "$2.5k-$5k",
        note: "Most founder MVP builds land here once scope, integrations, and handoff are clear.",
      },
      {
        label: "How pricing works",
        value: "Final quote depends on scope",
        note: "Complex workflows, billing, roles, and admin tooling push projects higher.",
      },
    ],
    channels: socialsConfig.filter((item) =>
      ["email", "x", "discord"].includes(item.id),
    ),
  },
  bookmarks: {
    title: "Bookmarks",
    items: [],
  },
  certifications: {
    title: "Certificates",
    items: [
      {
        id: "ms-genai",
        url: "https://www.linkedin.com/in/sehgalaayu/details/certifications/",
        title: "Generative AI Foundations",
        domain: "Microsoft",
        date: "Feb 2026",
        icon: FaMicrosoft,
      },
      {
        id: "cpp",
        url: "https://www.linkedin.com/in/sehgalaayu/details/certifications/",
        title: "C++ Object Basics: Functions, Recursion, and Objects",
        domain: "Codio",
        date: "Apr 2025",
        icon: FaCertificate,
      },
      {
        id: "smart-contracts",
        url: "https://www.linkedin.com/in/sehgalaayu/details/certifications/",
        title: "Smart Contracts",
        domain: "University at Buffalo · Coursera",
        date: "Nov 2024",
        icon: SiCoursera,
      },
      {
        id: "network",
        url: "https://www.linkedin.com/in/sehgalaayu/details/certifications/",
        title: "Fundamentals of Network Communication",
        domain: "University of Colorado",
        date: "Apr 2024",
        icon: FaUniversity,
      },
      {
        id: "blockchain",
        url: "https://www.linkedin.com/in/sehgalaayu/details/certifications/",
        title: "Introduction to Blockchain Technologies",
        domain: "INSEAD",
        date: "Apr 2024",
        icon: FaUniversity,
      },
    ],
  },
};
