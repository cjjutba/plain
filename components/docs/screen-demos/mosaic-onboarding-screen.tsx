"use client";

import { drawn, type Kind } from "@/components/docs/samples/mosaic-pictures";
import { MosaicOnboardingScreen, type MosaicInterest, type MosaicOnboardingStep } from "@/components/screens/mosaic-onboarding-screen";

import { Asked, later, useSteps } from "./shared";

const STEPS: { value: MosaicOnboardingStep; label: string }[] = [
  { value: "name", label: "Name" },
  { value: "identify", label: "Gender" },
  { value: "describe", label: "Own words" },
  { value: "place", label: "Country and language" },
  { value: "interests", label: "Interests" },
  { value: "tuning", label: "Making the feed" },
  { value: "ready", label: "Ready" },
];

/* The pictures are drawn for this demo. Your app gives the address of a photo. */
const TOPICS: [Kind, string][] = [
  ["pottery", "Ceramics"],
  ["mountains", "Mountains"],
  ["records", "Vinyl"],
  ["cats", "Cats"],
  ["noodles", "Noodles"],
  ["bikes", "Cycling"],
  ["rooms", "Living rooms"],
  ["patterns", "Patterns"],
  ["plants", "House plants"],
  ["skies", "Night skies"],
  ["coast", "By the sea"],
  ["lettering", "Lettering"],
  ["sneakers", "Sneakers"],
  ["desks", "Desk setups"],
  ["baking", "Baking"],
  ["cameras", "Film cameras"],
  ["fruit", "Fruit"],
  ["knitting", "Knitting"],
  ["quilts", "Quilts"],
  ["books", "Books"],
];

const INTERESTS: MosaicInterest[] = TOPICS.map(([kind, label]) => ({
  value: kind,
  label,
  picture: drawn(kind),
  more: [drawn(kind, true)],
}));

/* What the wall shows before anything is picked. The first ones are beside the card. */
const WALL = [
  ...(["forests", "coffee", "gardens", "pools", "steps", "hats", "prints", "balloons", "cities", "drawing"] as const).map((kind) => drawn(kind)),
  ...(["drawing", "prints", "pools", "cities", "forests", "balloons", "coffee", "gardens", "hats", "steps"] as const).map((kind) => drawn(kind, true)),
  ...(["fruit", "coast", "books", "bikes", "mountains", "quilts", "plants", "records"] as const).map((kind) => drawn(kind)),
];

function MosaicOnboardingDemo() {
  const { from, picked, setAt, finish, picker } = useSteps(STEPS, false, "The feed is open");
  const past = (step: MosaicOnboardingStep) => STEPS.findIndex((s) => s.value === from) > STEPS.findIndex((s) => s.value === step);
  return (
    <>
      <MosaicOnboardingScreen
        key={picked}
        logo={<span className="grid size-6 grid-cols-2 gap-[3px] *:rounded-[3px] *:bg-current"><i className="row-span-2" /><i /><i /></span>}
        email="jo@plain.dev"
        interests={INTERESTS}
        wall={WALL}
        defaultStep={from}
        /* A step in the middle starts with what came before it. */
        defaultAnswers={{
          name: "Jo Rivera",
          country: "US",
          language: "en-US",
          ...(from === "describe" && { identity: "own" }),
          ...(past("describe") && { identity: "woman" }),
          ...(past("interests") && { interests: ["mountains", "pottery", "records", "plants"] }),
        }}
        onStepChange={setAt}
        /* A name with a number in it is refused, to show that error. */
        onAnswer={async (answers, step) => {
          await later(500);
          if (step === "name" && /\d/.test(answers.name)) return { error: "A name can't have numbers in it." };
        }}
        onFinish={() => later(3200)}
        onDone={finish}
        switchHref="#"
      />
      {picker}
    </>
  );
}

export default function MosaicOnboardingScreenPreview() {
  return (
    <Asked>
      <MosaicOnboardingDemo />
    </Asked>
  );
}
