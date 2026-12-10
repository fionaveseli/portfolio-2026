"use client";

import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/cn";
import type { WalkthroughStep } from "@/types/project";

/** How long each screen stays while it plays by itself. */
const STEP_MS = 4000;

/**
 * A project told through its screens: a phone on one side, the story on the other. It plays
 * by itself until the visitor picks a step.
 */
export function Walkthrough({ steps }: { steps: readonly WalkthroughStep[] }) {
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
    <div className="grid items-center gap-5 rounded-panel bg-sheet-well p-5 sm:grid-cols-[auto_1fr]">
      <div className="mx-auto w-54 rounded-sheet bg-ink p-2">
        <div className="relative aspect-[390/720] overflow-hidden rounded-tile">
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

      <ol className="flex flex-col gap-1">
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
