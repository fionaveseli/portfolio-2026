import type { NomiDemoCraving } from "@/types/nomiDemo";

/** Copy and invented places for the playable Nomi demo in its project sheet. */

const friend = "Sanne";

export const nomiDemo = {
  label: "Try Nomi",
  friend,
  pick: {
    title: "Friday dinner. What are you craving?",
    body: `${friend} wants tacos. You can want something else.`,
  },
  swipe: {
    counter: (current: number, total: number) => `${current} of ${total}`,
    hint: "Swipe the card, or use the buttons.",
    pass: "Pass",
    yes: "I'm in",
  },
  agreed: {
    title: "Everyone's in!",
    you: (dish: string) => `${dish} for you`,
    friend: (dish: string) => `${dish} for ${friend}`,
  },
  close: {
    title: "So close.",
    body: `No spot you both liked this time. ${friend} is still hungry.`,
  },
  again: "Play again",
} as const;

export const nomiDemoCravings = [
  {
    id: "ramen",
    label: "Ramen",
    tone: { bg: "#F2AC8A", fg: "#111114" },
    cards: [
      { dish: "Shoyu ramen", place: "Noodle Almanac", price: "€14.50" },
      { dish: "Tonkotsu ramen", place: "Hall Oost", price: "€15.50" },
      { dish: "Spicy miso ramen", place: "Fig Lantern", price: "€16.00" },
    ],
  },
  {
    id: "pizza",
    label: "Pizza",
    tone: { bg: "#F1D38E", fg: "#111114" },
    cards: [
      { dish: "Margherita", place: "Paper Plane Pizza", price: "€11.50" },
      { dish: "Nduja pizza", place: "Hall Oost", price: "€14.00" },
      { dish: "White pizza", place: "Fig Lantern", price: "€13.50" },
    ],
  },
  {
    id: "matcha",
    label: "Matcha",
    tone: { bg: "#C8DDA0", fg: "#111114" },
    cards: [
      { dish: "Iced matcha latte", place: "Mochi Moon", price: "€5.75" },
      { dish: "Matcha soft serve", place: "Hall Oost", price: "€5.00" },
      { dish: "Matcha tiramisu", place: "Fig Lantern", price: "€7.00" },
    ],
  },
] as const satisfies readonly NomiDemoCraving[];

/** The places the friend said yes to, and what they'd have there. */
export const friendDishes: Readonly<Record<string, string>> = {
  "Hall Oost": "Birria tacos",
  "Fig Lantern": "Mushroom tacos",
};
