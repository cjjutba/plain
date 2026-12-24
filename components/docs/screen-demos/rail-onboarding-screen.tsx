"use client";

import { RailOnboardingScreen, type RailAnswers, type RailOnboardingStep, type RailPhoto } from "@/components/screens/rail-onboarding-screen";

import { Asked, later, useSteps } from "./shared";

const STEPS: { value: RailOnboardingStep; label: string }[] = [
  { value: "service", label: "Service" },
  { value: "start", label: "Start" },
  { value: "years", label: "Years of work" },
  { value: "qualifications", label: "Background" },
  { value: "profiles", label: "Online profiles" },
  { value: "location", label: "Location" },
  { value: "photos", label: "Photos" },
  { value: "title", label: "Name of the service" },
  { value: "expertise", label: "Expertise" },
  { value: "offerings-intro", label: "Price list" },
  { value: "offerings", label: "Offerings" },
  { value: "offering-kind", label: "Offering: type" },
  { value: "offering-photo", label: "Offering: photo" },
  { value: "offering-title", label: "Offering: name" },
  { value: "offering-text", label: "Offering: description" },
  { value: "offering-price", label: "Offering: price" },
  { value: "requirements", label: "Terms" },
  { value: "submit", label: "Last look" },
  { value: "submitted", label: "Sent" },
];

/* Drawn, so the demo has photos to use without a file from the reader. */
const draw = (inside: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">${inside}</svg>`)}`;

const SAMPLES: RailPhoto[] = [
  {
    id: "sample-dunes",
    name: "Dunes at sunset",
    url: draw(
      `<defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="#f7b267"/><stop offset=".55" stop-color="#f4845f"/><stop offset="1" stop-color="#b8476a"/></linearGradient><linearGradient id="d" x2="1" y2="1"><stop stop-color="#e0965c"/><stop offset="1" stop-color="#7a3b4e"/></linearGradient></defs><path fill="url(#s)" d="M0 0h400v400H0z"/><circle cx="262" cy="150" r="46" fill="#ffe8c2"/><path fill="#a4506a" d="M0 232c80-40 150-34 220-6s120 20 180-12v186H0z"/><path fill="url(#d)" d="M0 300c70-62 130-74 190-40 30 18 60 60 210 28v112H0z"/><path fill="#5b2a40" d="M190 260c-40 40-90 90-190 110v30h400v-20c-110-10-170-60-210-120z"/>`,
    ),
  },
  {
    id: "sample-vase",
    name: "Vase by a window",
    url: draw(
      `<path fill="#e9e2d4" d="M0 0h400v400H0z"/><path fill="#f8f4ea" d="M60 0h130l70 300H130z"/><path fill="#c9b79c" d="M0 300h400v100H0z"/><path fill="#b7a386" d="M0 300h400v8H0z"/><ellipse cx="236" cy="330" rx="90" ry="12" fill="#8d7a5f" opacity=".5"/><g fill="none" stroke="#5d7452" stroke-width="5" stroke-linecap="round"><path d="M200 200c-6-50-30-80-60-96M202 200c4-60 20-90 40-120M204 200c10-40 40-60 74-66"/></g><g fill="#d8694f"><circle cx="138" cy="102" r="26"/><circle cx="244" cy="76" r="30"/></g><circle cx="282" cy="132" r="24" fill="#e9a23b"/><g fill="#7a2f28"><circle cx="138" cy="102" r="8"/><circle cx="244" cy="76" r="9"/><circle cx="282" cy="132" r="7"/></g><path fill="#2f6f7e" d="M176 196h52c-4 26 34 42 34 82 0 34-24 52-60 52s-60-18-60-52c0-40 38-56 34-82z"/><path fill="#fff" opacity=".18" d="M170 250c-14 16-14 40-4 56-4-26 2-40 16-60z"/>`,
    ),
  },
  {
    id: "sample-city",
    name: "Street at night",
    url: draw(
      `<path fill="#141a38" d="M0 0h400v400H0z"/><circle cx="320" cy="66" r="24" fill="#f5edc9"/><path fill="#27305e" d="M0 150h70v250H0zM86 100h74v300H86zM248 130h66v270h-66zM330 90h70v310h-70z"/><path fill="#1c2349" d="M150 60h110v340H150z"/><g fill="#ffd27a"><path d="M100 120h14v18h-14zM128 120h14v18h-14zM100 160h14v18h-14zM128 200h14v18h-14zM170 84h16v22h-16zM202 84h16v22h-16zM202 130h16v22h-16zM234 130h14v22h-14zM170 176h16v22h-16zM234 222h14v22h-14zM264 150h14v18h-14zM290 190h14v18h-14zM346 116h16v20h-16zM374 116h14v20h-14zM346 160h16v20h-16zM374 204h14v20h-14zM14 176h16v18H14zM42 216h14v18H42z"/></g><path fill="#0b0f24" d="M0 330h400v70H0z"/><path stroke="#ff7a59" stroke-width="6" stroke-linecap="round" d="M20 372h120M190 356h90"/><path stroke="#fff3c9" stroke-width="5" stroke-linecap="round" d="M230 380h150M60 352h80"/>`,
    ),
  },
  {
    id: "sample-beach",
    name: "Beach from above",
    url: draw(
      `<path fill="#f0d9a8" d="M0 0h400v400H0z"/><path fill="#8fd3cf" d="M400 0v400H250c-30-60 20-100-6-170S290 80 250 0z"/><path fill="#3a9fa8" d="M400 0v400h-90c-20-70 30-110 6-180S356 70 330 0z"/><path fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" d="M250 0c40 80-30 160-6 230s-24 110 6 170"/><g transform="translate(110 130)"><circle r="58" fill="#fff"/><path fill="#d9503f" d="M0 0 0-58A58 58 0 0 1 41-41zM0 0 58 0A58 58 0 0 1 41 41zM0 0 0 58A58 58 0 0 1-41 41zM0 0-58 0A58 58 0 0 1-41-41z"/><circle r="6" fill="#8c2f24"/></g><path fill="#4b77a8" d="m60 268 46-12 24 92-46 12z"/><path stroke="#fff" stroke-width="7" d="m74 276 22 84"/>`,
    ),
  },
  {
    id: "sample-chair",
    name: "Studio with a chair",
    url: draw(
      `<path fill="#d9a7a0" d="M0 0h400v400H0z"/><path fill="#c98f88" d="M80 0h240v262c0 30 30 40 80 44v94H0v-94c50-4 80-14 80-44z"/><ellipse cx="204" cy="350" rx="96" ry="13" fill="#7f4c4a" opacity=".45"/><g stroke="#5a3a2a" stroke-width="9" stroke-linecap="round"><path d="m156 256-18 92M252 256l18 92M170 256v80M238 256v80"/></g><path fill="#2f4858" d="M150 130c0-26 108-26 108 0l6 104H144z"/><path fill="#3f6276" d="M134 226h140c10 0 12 34 0 34H134c-12 0-10-34 0-34z"/><path fill="#fff" opacity=".12" d="M160 136c4-12 40-14 44-12l-4 98h-46z"/><path fill="#f3e3cf" d="M318 40h40l16 60h-72z"/><path stroke="#4d3a36" stroke-width="5" d="M338 100v230"/>`,
    ),
  },
];

const DRAFT: Partial<RailAnswers> = {
  service: "photography",
  years: 6,
  qualifications: { experience: "Shot the opening season of a small theatre, on stage and behind it", training: "Two years as an assistant in a portrait studio" },
  area: { place: "Lisbon", radius: 12 },
  photos: SAMPLES,
  title: "Portraits by Jo",
  expertise: "I work with daylight, one lens and no rush",
  offerings: [
    { id: "offering-1", kind: "portrait", photo: "sample-chair", title: "Portrait session", text: "One hour in the studio or outside. You get ten edited photos in a private album within a week.", price: 90, unit: "session" },
    { id: "offering-2", kind: "family", photo: "sample-beach", title: "Family morning", text: "Two easy hours on the beach, before it gets busy.", price: 140, unit: "session" },
  ],
};

/* Opened in the middle, a step has the answers of the steps before it. */
function draftFor(step: RailOnboardingStep): Partial<RailAnswers> {
  const at = STEPS.findIndex((one) => one.value === step);
  const has = (needed: RailOnboardingStep) => at > STEPS.findIndex((one) => one.value === needed);
  return {
    ...(has("service") && { service: DRAFT.service }),
    ...(has("years") && { years: DRAFT.years }),
    ...(has("qualifications") && { qualifications: DRAFT.qualifications }),
    ...(has("location") && { area: DRAFT.area }),
    ...(has("photos") && { photos: DRAFT.photos }),
    ...(has("title") && { title: DRAFT.title }),
    ...(has("expertise") && { expertise: DRAFT.expertise }),
    ...(has("offerings-intro") && { offerings: DRAFT.offerings }),
    ...(has("requirements") && { agreed: true }),
  };
}

/*
 * Beside the mark on a phone, narrower under 380 so it stays off the first tile. Under 360 the tiles
 * need all of that line, so it goes between the step and Save. On a wide window it is in the line of the header.
 */
const BESIDE = "bottom-auto max-md:top-2.5 max-md:left-[57px] max-md:[&_button]:w-16 max-md:[&_button]:px-2.5 max-[23.75rem]:[&_button]:w-11 max-[23.75rem]:[&_button_span]:hidden max-[22.5rem]:top-[58px] max-[22.5rem]:left-[182px] max-[22.5rem]:[&_button]:h-7 md:top-[34px] md:max-lg:left-52 lg:left-auto lg:right-48";

function RailOnboardingDemo() {
  const { from, picked, setAt, finish, picker } = useSteps(STEPS, true, "Your listing is sent", BESIDE);
  return (
    <>
      <RailOnboardingScreen
        key={picked}
        logo={<span className="size-[0.8em] rotate-45 rounded-[0.2em] border-[0.14em] border-current" />}
        personName="Jo Rivera"
        defaultStep={from}
        defaultAnswers={draftFor(from)}
        samplePhotos={SAMPLES}
        onStepChange={setAt}
        onSave={async (answers, step) => {
          await later(500);
          /* Name the service "Taken" to see a save that fails. */
          if (step === "title" && answers.title.toLowerCase() === "taken") return { error: "Another listing has that name. Try a different one." };
        }}
        onUpload={() => later(1100)}
        onSubmit={() => later(1600)}
        onExit={() => later(700)}
        onDone={finish}
        termsHref="#"
        rulesHref="#"
        cancellationHref="#"
        privacyHref="#"
        homeHref="#"
      />
      {picker}
    </>
  );
}

export default function RailOnboardingScreenPreview() {
  return (
    <Asked>
      <RailOnboardingDemo />
    </Asked>
  );
}
