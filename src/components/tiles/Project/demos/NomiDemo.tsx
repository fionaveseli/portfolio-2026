"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type RefObject } from "react";

import { Pill } from "@/components/ui/Pill";
import { friendDishes, nomiDemo, nomiDemoCravings } from "@/content/nomiDemo";
import { toneVars } from "@/lib/tone";
import type { NomiDemoCard, NomiDemoCraving } from "@/types/nomiDemo";

/** How far a card is dragged before it counts as an answer, in pixels. */
const SWIPE_DISTANCE = 80;

interface Round {
  craving: NomiDemoCraving;
  /** The card being swiped; past the last one, the round is over. */
  index: number;
  liked: readonly NomiDemoCard[];
}

/** A round of Nomi's Crave together: pick a craving, swipe three dishes, land on a place. */
export function NomiDemo() {
  const [round, setRound] = useState<Round | null>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const card = round?.craving.cards[round.index];
  const step = !round ? "pick" : card ? "swipe" : "result";

  // The pressed button goes away with its step, so move focus along with the visitor.
  const shownStep = useRef(step);
  useEffect(() => {
    if (shownStep.current === step) return;
    shownStep.current = step;
    titleRef.current?.focus({ preventScroll: true });
  }, [step]);

  const answer = (yes: boolean) =>
    setRound((current) => {
      const answered = current?.craving.cards[current.index];
      if (!current || !answered) return current;
      return {
        ...current,
        index: current.index + 1,
        liked: yes ? [...current.liked, answered] : current.liked,
      };
    });

  return (
    <section
      aria-label={nomiDemo.label}
      className="flex flex-col gap-4 rounded-panel bg-sheet-well p-5"
    >
      <div className="flex justify-between text-caption font-semibold text-sheet-muted">
        <span>{nomiDemo.label}</span>
        {round && card && (
          <span>{nomiDemo.swipe.counter(round.index + 1, round.craving.cards.length)}</span>
        )}
      </div>

      {!round && (
        <div className="flex min-h-72 flex-col justify-center gap-4">
          <h3
            ref={titleRef}
            tabIndex={-1}
            className="font-grotesque text-sheet-title-role outline-none"
          >
            {nomiDemo.pick.title}
          </h3>
          <p className="text-small text-sheet-muted">{nomiDemo.pick.body}</p>
          <div className="flex flex-wrap gap-2">
            {nomiDemoCravings.map((craving) => (
              <Pill
                key={craving.id}
                variant="ink"
                onClick={() => setRound({ craving, index: 0, liked: [] })}
              >
                {craving.label}
              </Pill>
            ))}
          </div>
        </div>
      )}

      {round && card && (
        <div className="flex min-h-72 flex-col justify-between gap-4">
          <h3 ref={titleRef} tabIndex={-1} className="sr-only">
            {round.craving.label}
          </h3>
          <SwipeCard key={card.dish} card={card} craving={round.craving} onAnswer={answer} />
          <div className="flex flex-wrap items-center gap-2">
            <Pill variant="paper" onClick={() => answer(false)}>
              {nomiDemo.swipe.pass}
            </Pill>
            <Pill variant="ink" onClick={() => answer(true)}>
              {nomiDemo.swipe.yes}
            </Pill>
            <span className="text-fine text-sheet-muted">{nomiDemo.swipe.hint}</span>
          </div>
        </div>
      )}

      {round && !card && (
        <Result round={round} titleRef={titleRef} onAgain={() => setRound(null)} />
      )}
    </section>
  );
}

interface SwipeCardProps {
  card: NomiDemoCard;
  craving: NomiDemoCraving;
  onAnswer: (yes: boolean) => void;
}

/** Drag right for yes, left to pass. The buttons below do the same. */
function SwipeCard({ card, craving, onAnswer }: SwipeCardProps) {
  const reduceMotion = useReducedMotion() === true;

  return (
    <motion.article
      aria-live="polite"
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.8}
      whileDrag={reduceMotion ? undefined : { scale: 1.02 }}
      onDragEnd={(_, { offset }) => {
        if (Math.abs(offset.x) >= SWIPE_DISTANCE) onAnswer(offset.x > 0);
      }}
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      style={toneVars(craving.tone)}
      className="flex min-h-48 touch-pan-y flex-col justify-between gap-6 rounded-card bg-(--accent) p-5 text-(--on-accent) select-none"
    >
      <span className="font-grotesque text-sheet-title-role">{card.dish}</span>
      <span className="flex justify-between gap-4 text-row font-semibold">
        <span>{card.place}</span>
        <span>{card.price}</span>
      </span>
    </motion.article>
  );
}

interface ResultProps {
  round: Round;
  titleRef: RefObject<HTMLHeadingElement | null>;
  onAgain: () => void;
}

/** You agree on a place, not a dish: somewhere each of you liked something. */
function Result({ round, titleRef, onAgain }: ResultProps) {
  const pick = round.liked.find(({ place }) => place in friendDishes);

  return (
    <div className="flex min-h-72 flex-col justify-between gap-4">
      <div
        style={toneVars(round.craving.tone)}
        className="flex grow flex-col justify-center gap-3 rounded-card bg-(--accent) p-5 text-(--on-accent)"
      >
        <h3
          ref={titleRef}
          tabIndex={-1}
          className="font-grotesque text-sheet-title-role outline-none"
        >
          {pick ? nomiDemo.agreed.title : nomiDemo.close.title}
        </h3>
        {pick ? (
          <div className="text-row">
            <p className="font-bold">{pick.place}</p>
            <p>{nomiDemo.agreed.you(pick.dish)}</p>
            <p>{nomiDemo.agreed.friend(friendDishes[pick.place] ?? "")}</p>
          </div>
        ) : (
          <p className="text-row">{nomiDemo.close.body}</p>
        )}
      </div>
      <Pill variant="ink" className="self-start" onClick={onAgain}>
        {nomiDemo.again}
      </Pill>
    </div>
  );
}
