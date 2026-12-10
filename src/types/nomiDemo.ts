import type { Tone } from "@/types/ui";

/** One dish to swipe in the Nomi demo. */
export interface NomiDemoCard {
  readonly dish: string;
  readonly place: string;
  readonly price: string;
}

export interface NomiDemoCraving {
  readonly id: string;
  readonly label: string;
  readonly tone: Tone;
  readonly cards: readonly NomiDemoCard[];
}
