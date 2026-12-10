"use client";

import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/cn";
import type { WalkthroughDevice, WalkthroughStep } from "@/types/project";

/** How long each screen stays while it plays by itself. */
const STEP_MS = 4000;

/** The frame around the screens, and how it sits next to the story. */
const frames = {
  phone: {
    layout: "sm:grid-cols-[auto_1fr]",
    device: "mx-auto w-54 rounded-sheet bg-ink p-2",
    screen: "aspect-[390/720] rounded-tile",
  },
  laptop: {
    layout: "",
    device: "w-full rounded-card bg-ink p-1.5 pt-4",
    screen: "aspect-[1024/640] rounded-[4px]",
  },
  slide: {
    layout: "",
    device: "w-full",
    screen: "aspect-[1024/640] rounded-card",
  },
} as const satisfies Record<WalkthroughDevice, Record<string, string>>;

/**
 * A project told through its screens: a phone beside the story, or a laptop above it. It
 * plays by itself until the visitor picks a step.
 */
export function Walkthrough({
  steps,
  device = "phone",
}: {
  steps: readonly WalkthroughStep[];
  device?: WalkthroughDevice | undefined;
}) {
  const frame = frames[device];
  const reduceMotion = useReducedMotion() === true;
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState(false);
  const playing = !picked && !reduceMotion;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(
      () => setActive((current) => (current + 1) % steps.length),
      STEP_MS,
    );
    return () => window.clearInterval(timer);
  }, [playing, steps.length]);

  const pick = (index: number) => {
    setPicked(true);
    setActive(index);
  };

  return (
    <div className={cn("grid items-center gap-5 rounded-panel bg-sheet-well p-5", frame.layout)}>
      <div className={frame.device}>
        <div className={cn("relative overflow-hidden", frame.screen)}>
          {steps.map((step, index) => (
            <Image
              key={step.title}
              src={step.image}
              alt={index === active ? step.alt : ""}
              fill
              unoptimized
              draggable={false}
              className={cn(
                "object-cover transition-[opacity,translate] duration-500 ease-out-soft motion-reduce:transition-none",
                index === active ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
              )}
            />
          ))}
        </div>
      </div>

      <ol className={cn("flex flex-col gap-1", device !== "phone" && "sm:grid sm:grid-cols-2")}>
        {steps.map((step, index) => (
          <li key={step.title}>
            <button
              type="button"
              aria-current={index === active ? "step" : undefined}
              onClick={() => pick(index)}
              className="group flex w-full cursor-pointer gap-3 rounded-card p-3 text-left text-sheet-muted transition-colors duration-300 aria-[current=step]:bg-sheet aria-[current=step]:text-sheet-fg"
            >
              <span
                aria-hidden="true"
                className="flex size-6 flex-none items-center justify-center rounded-full bg-sheet-line text-caption font-semibold transition-colors duration-300 group-aria-[current=step]:bg-(--accent) group-aria-[current=step]:text-(--on-accent)"
              >
                {index + 1}
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="text-row font-semibold">{step.title}</span>
                <span className="text-fine">{step.text}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
