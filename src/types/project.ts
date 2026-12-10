import type { StaticImageData } from "next/image";

import type { Tone } from "@/types/ui";

/** Font family a project's name is set in on its tile. */
export type WordmarkFamily = "sans" | "mono" | "grotesque" | "serif";

/**
 * How a project's name looks on its tile: each one is set like its own logo.
 * `size` is a percentage of the tile's shorter side.
 */
export interface Wordmark {
  readonly text: string;
  readonly family: WordmarkFamily;
  readonly weight: 400 | 500 | 600 | 800;
  readonly size: number;
  readonly leading: number;
  /** Letter spacing in em. */
  readonly tracking?: number;
  readonly italic?: boolean;
}

/** An outside link shown at the bottom of a project sheet. */
export interface ProjectLink {
  /** Pill text, e.g. "View on GitHub". */
  readonly label: string;
  readonly href: `https://${string}`;
}

/** The frame a walkthrough's screens sit in. */
/** "slide": a finished landscape picture with its own devices in it, shown without a frame. */
export type WalkthroughDevice = "phone" | "laptop" | "slide";

/** One screen of a project's walkthrough, with the part of the story it tells. */
export interface WalkthroughStep {
  readonly title: string;
  readonly text: string;
  /** A phone screenshot, 390 by 720, or a laptop screen or slide, 1024 by 640 (or twice that). */
  readonly image: StaticImageData;
  /** What the screenshot shows, for screen readers. */
  readonly alt: string;
}

export interface Project {
  /** URL slug and grid tile id: /work/<slug>. */
  readonly slug: string;
  readonly title: string;
  /** Short kind shown on the tile, e.g. "Own product". */
  readonly kind: string;
  readonly tone: Tone;
  readonly wordmark: Wordmark;
  /** First paragraph of the project sheet: what it is, in a sentence or two. */
  readonly summary: string;
  /** The project told through its screens. */
  readonly walkthrough?: readonly WalkthroughStep[];
  /** Which frame the walkthrough uses; a phone unless set. */
  readonly walkthroughDevice?: WalkthroughDevice;
  /** What I did and what's worth knowing, one point per line. */
  readonly highlights: readonly string[];
  /** My part in it, e.g. "Design and build". */
  readonly role: string;
  /** e.g. "2026" or "2023 to 2026"; left out when unsure. */
  readonly year?: string;
  readonly stack?: string;
  /** e.g. "Coming soon" or "In progress"; left out once it's live. */
  readonly status?: string;
  /** Outside links at the bottom of the sheet; the first is the main one. */
  readonly links?: readonly ProjectLink[];
}
