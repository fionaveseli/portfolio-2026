import type { Project } from "@/types/project";

import nomiCrave from "@/assets/nomi/crave.jpg";
import nomiResult from "@/assets/nomi/result.jpg";
import nomiRoom from "@/assets/nomi/room.jpg";
import nomiSwipe from "@/assets/nomi/swipe.jpg";

/**
 * Every project, in numbering order: the first is "01". Adding one here adds its tile
 * to the grid (at the end, unless src/content/grid.ts places it) and its page.
 *
 * Each project's details fill the sheet that opens from its tile.
 */
export const projects = [
  {
    slug: "nomi",
    title: "Nomi",
    kind: "Own product",
    tone: { bg: "#FF5FA2", fg: "#111114" },
    wordmark: {
      text: "nomi",
      family: "grotesque",
      weight: 800,
      size: 34,
      leading: 0.85,
      tracking: -0.06,
    },
    summary:
      "You know the group chat. One person wants ramen, one wants dumplings, and nobody wants to be the one who picks. Nomi lets everyone keep their own craving and finds the place that works for all of them.",
    walkthrough: [
      {
        title: "Start with a craving",
        text: "Most food apps start with a restaurant. Nomi starts with what you feel like eating.",
        image: nomiCrave,
        alt: "Nomi asking what you're craving, with ramen picked.",
      },
      {
        title: "Bring your friends",
        text: "Share a link. They join from their browser, each with a craving of their own.",
        image: nomiRoom,
        alt: "A waiting room with three friends craving ramen, dumplings and noodles.",
      },
      {
        title: "Everyone swipes",
        text: "You see ramen, your friend sees dumplings. Nobody has to give in.",
        image: nomiSwipe,
        alt: "A ramen dish to say yes or no to, with each friend's craving above it.",
      },
      {
        title: "Same table",
        text: "Nomi lands on a place where each of you said yes to something.",
        image: nomiResult,
        alt: "Everyone's in: Noodle Almanac, with a dish for each of the three friends.",
      },
    ],
    highlights: [
      "My own product: the idea, the brand, the design and the code.",
      "People agree on a place, not a dish. It's a small rule, but it means a vegetarian and a meat eater can still end up at the same table.",
      "Guests join with just a name, because nobody wants to make an account to say what they'd like for dinner.",
      "Not everyone likes swiping, so your own results come as a grid too.",
    ],
    role: "Founder, design and build",
    year: "2026",
    stack: "Next.js, TypeScript, TailwindCSS, Supabase",
    status: "Coming soon",
  },
  {
    slug: "dayli",
    title: "Dayli",
    kind: "Mobile app",
    tone: { bg: "#FFD6E0", fg: "#2B1B3D" },
    wordmark: {
      text: "Dayli",
      family: "sans",
      weight: 600,
      size: 30,
      leading: 0.9,
      tracking: -0.05,
    },
    summary:
      "A visual life planner: a calendar for fixed commitments, a checklist for flexible tasks, and Life Chapters for the bigger goals.",
    highlights: [
      "Started from juggling a full-time job with university.",
      "Made for the big goals and the small daily reminders, like a school pickup or leaving work early.",
      "A native app for iPhone and Android, with a website that explains it.",
      "Building it end to end: frontend, backend, mobile and an AI-guided onboarding.",
    ],
    role: "Own product, design and build",
    year: "2026",
    stack: "Expo, React Native, Supabase",
    status: "In progress",
  },
  {
    slug: "blue-bamboo",
    title: "Blue Bamboo",
    kind: "Client rebrand",
    tone: { bg: "#173B2C", fg: "#B9DDB6" },
    wordmark: {
      text: "Blue Bamboo",
      family: "serif",
      weight: 400,
      size: 24,
      leading: 0.9,
      italic: true,
    },
    summary:
      "A full rebrand of a calm, interactive learning platform. No gamification, no rewards, just a quiet place to learn.",
    highlights: [
      "Working directly with the founder on design, features and priorities.",
      "A warm watercolour direction across the landing page, the dashboard and the learning canvas: human, but never childish.",
      "Planning a UI refactor of the learning canvas, starting with an inventory of everything it does so nothing breaks.",
    ],
    role: "Design and frontend",
    year: "2026",
    stack: "React",
    status: "In progress",
  },
  {
    slug: "sasa",
    title: "Sasa",
    kind: "Full-stack app",
    tone: { bg: "#6D28D9", fg: "#FFFFFF" },
    wordmark: {
      text: "Sasa",
      family: "mono",
      weight: 500,
      size: 34,
      leading: 0.9,
      tracking: -0.06,
    },
    summary: "A platform for running board game tournaments, built as a university project.",
    highlights: [
      "Built the app and its logic from a design I was given.",
      "Full stack: a Next.js frontend with a Node.js backend.",
    ],
    role: "Development",
    stack: "Next.js, TypeScript, Zustand, TailwindCSS, Node.js",
    link: { label: "View on GitHub", href: "https://github.com/fionaveseli/sasa" },
  },
  {
    slug: "medical-practice",
    title: "Medical practice",
    kind: "Client website",
    tone: { bg: "#0E3B43", fg: "#A9E5D2" },
    wordmark: {
      text: "Medical Practice",
      family: "serif",
      weight: 400,
      size: 24,
      leading: 0.95,
    },
    summary:
      "An informative website for a spinal surgeon, explaining the surgeries he performs, with fun facts about spinal problems along the way.",
    highlights: [
      "I designed it and built the frontend, working on it together with my brother.",
      "Informative pages for each surgery, written to be easy to follow, plus fun facts about common spinal problems.",
    ],
    role: "Design and frontend",
    stack: "Next.js, TailwindCSS",
  },
] as const satisfies readonly Project[];

/** "01", "02" … from a project's position in the list. */
export function projectNumber(slug: string): string {
  const index = projects.findIndex((project) => project.slug === slug);
  return String(index + 1).padStart(2, "0");
}
