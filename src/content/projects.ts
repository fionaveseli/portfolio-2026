import type { Project } from "@/types/project";

import dayliChapter from "@/assets/dayli/chapter.jpg";
import dayliStart from "@/assets/dayli/start.jpg";
import dayliToday from "@/assets/dayli/today.jpg";
import dayliWeek from "@/assets/dayli/week.jpg";
import medicalCondition from "@/assets/medical-practice/condition.jpg";
import medicalHome from "@/assets/medical-practice/home.jpg";
import medicalProcedure from "@/assets/medical-practice/procedure.jpg";
import medicalSearch from "@/assets/medical-practice/search.jpg";
import nomiCrave from "@/assets/nomi/crave.jpg";
import nomiResult from "@/assets/nomi/result.jpg";
import nomiRoom from "@/assets/nomi/room.jpg";
import nomiSwipe from "@/assets/nomi/swipe.jpg";
import sasaBracket from "@/assets/sasa/bracket.jpg";
import sasaDashboard from "@/assets/sasa/dashboard.jpg";
import sasaHome from "@/assets/sasa/home.jpg";
import sasaTournaments from "@/assets/sasa/tournaments.jpg";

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
    walkthroughDevice: "slide",
    walkthrough: [
      {
        title: "Start with a craving",
        text: "Most food apps start with a restaurant. Nomi starts with what you feel like eating.",
        image: nomiCrave,
        alt: "Nomi asking what you're craving, with ramen picked, on pink with craving stickers around the phone.",
      },
      {
        title: "Bring your friends",
        text: "Share a link. They join from their browser, each with a craving of their own.",
        image: nomiRoom,
        alt: "Different cravings. Same table.: a waiting room with three friends craving ramen, dumplings and noodles.",
      },
      {
        title: "Everyone swipes",
        text: "You see ramen, your friend sees dumplings. Nobody has to give in.",
        image: nomiSwipe,
        alt: "Nobody has to give in: a ramen dish to skip or save, with each friend's craving above it.",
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
      "Some things in a week can't move: work, classes, the school run. Dayli puts those first, then finds room for everything else around them.",
    walkthrough: [
      {
        title: "Say it in your own words",
        text: "Describe your week the way you'd tell a friend. Dayli sorts what's fixed from what can move.",
        image: dayliStart,
        alt: "Dayli asking what your life looks like, with a week described in a few sentences.",
      },
      {
        title: "Wake up to a plan",
        text: "Each morning there's a plan to approve, and the small things you'd otherwise forget.",
        image: dayliToday,
        alt: "Today's plan: leave work at four, three flexible tasks, and reminders below.",
      },
      {
        title: "Let things move",
        text: "Work stays put. The flexible things fit around it, and move on when a day runs out.",
        image: dayliWeek,
        alt: "A week at a glance, with fixed hours in colour and the free time left over.",
      },
      {
        title: "Keep the bigger picture",
        text: "Life Chapters connect this week's tasks to what you're working towards.",
        image: dayliChapter,
        alt: "A chapter called The Final Semester, with its goals and weekly rhythm.",
      },
    ],
    highlights: [
      "It started with me juggling a full-time job and university.",
      "Dayli makes the plan, and you approve it.",
      "Big goals and small reminders live in one place, so a thesis deadline and a school pickup end up in the same plan.",
      "One native app for iPhone and Android that I'm building end to end: design, frontend, backend and an AI-guided setup.",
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
    tone: { bg: "#4F1787", fg: "#BAFF26" },
    wordmark: {
      text: "sasa",
      family: "grotesque",
      weight: 600,
      size: 36,
      leading: 0.85,
      tracking: -0.05,
    },
    summary: "A platform for running board game tournaments, built as a university project.",
    walkthroughDevice: "laptop",
    walkthrough: [
      {
        title: "Unite. Compete. Conquer.",
        text: "A home for university board game tournaments, from sign-up to the final.",
        image: sasaHome,
        alt: "The Sasa logo and tagline in lime on purple, next to four illustrated game boards.",
      },
      {
        title: "Your season at a glance",
        text: "Your next match, your win rate, your team and the current bracket, all on one screen.",
        image: sasaDashboard,
        alt: "The dashboard: a welcome banner, wins and matches, the next match between Dice Dynasty and Wild Cards, the live bracket and your team.",
      },
      {
        title: "Find your team",
        text: "Every team at your university, two players each. Join one with a spot left, or start your own.",
        image: sasaTournaments,
        alt: "The teams page: a card for each team with its crest, bio, players and free spots.",
      },
      {
        title: "Follow the bracket",
        text: "Winners move up round by round, with every score on the board.",
        image: sasaBracket,
        alt: "The Northgate Cup bracket: winners highlighted in lime with their scores, and the final still to be decided.",
      },
    ],
    highlights: [
      "Built the app and its logic from a design I was given.",
      "Frontend in Next.js, built against a REST API contract, with a demo mode that runs the whole app in the browser.",
    ],
    role: "Development",
    stack: "Next.js, TypeScript, TailwindCSS, Radix UI",
    links: [
      { label: "Live preview", href: "https://sasa-sooty.vercel.app" },
      { label: "View on GitHub", href: "https://github.com/fionaveseli/sasa" },
    ],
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
    walkthrough: [
      {
        title: "Start somewhere calm",
        text: "Conditions or procedures: two clear ways in, for someone who may be worried.",
        image: medicalHome,
        alt: "The home page: a short introduction, a consultation button, and links to conditions and procedures.",
      },
      {
        title: "Understand the problem",
        text: "Every condition gets its own page, from what a disc even is to what can be done about it.",
        image: medicalCondition,
        alt: "The herniated discs page, with an overview and an explanation of what a spinal disc is.",
      },
      {
        title: "Find the right surgery",
        text: "Long medical names are hard to remember, so part of one is enough to find it.",
        image: medicalSearch,
        alt: "The procedures page with fusion typed into the search, and the first matching surgery.",
      },
      {
        title: "Know what to expect",
        text: "Each surgery is explained step by step, before anyone sits down in the surgeon's office.",
        image: medicalProcedure,
        alt: "The discectomy page, with a drawing and a description of the surgery.",
      },
    ],
    highlights: [
      "I designed it and built the frontend, working on it together with my brother.",
      "Informative pages for each surgery, written to be easy to follow, plus fun facts about common spinal problems.",
      "These screens are anonymised: the client's details are removed, and the photos and medical images are replaced with drawings.",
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
