import { SCORES, type IconCue, type IconScore } from "@/components/icons/icon-scores"

type IconSound = {
  /** When something is heard first, in milliseconds after the press. */
  at: number
  /** When its hit is heard. Only a recording that a score plays has one. */
  hit?: number
  /** The MP3 as text, in base64. */
  mp3: string
}

/** Sounds from outside this folder, for icons of your own. They win over the built-in ones of the same name. */
type MoreSounds = {
  /** What each icon plays. A cue can also use a built-in recording. */
  scores: Readonly<Record<string, IconScore>>
  recordings?: Readonly<Record<string, () => Promise<IconSound>>>
}

/*
 * Plays the sounds. There is one AudioContext for the whole page. It is made at
 * the first press, because a browser keeps sound off until then, and it sleeps
 * when nothing has played for a while. icon-sounds.tsx loads this file after
 * the page, so nothing here is in the first load of an app.
 */

/** The recordings, by name. Each is a file of its own, so a page gets only the ones it plays. icon-scores.ts says which icon plays which. */
const SOUNDS: Readonly<Record<string, () => Promise<IconSound>>> = {
  "anvil-strike": () => import("./sounds/anvil-strike").then((file) => file.anvilStrikeSound),
  "apple-bite": () => import("./sounds/apple-bite").then((file) => file.appleBiteSound),
  "bag-crinkle": () => import("./sounds/bag-crinkle").then((file) => file.bagCrinkleSound),
  "ball-bounce": () => import("./sounds/ball-bounce").then((file) => file.ballBounceSound),
  "ball-kick": () => import("./sounds/ball-kick").then((file) => file.ballKickSound),
  "bed-creak": () => import("./sounds/bed-creak").then((file) => file.bedCreakSound),
  "bell-large": () => import("./sounds/bell-large").then((file) => file.bellLargeSound),
  "belt-buckle": () => import("./sounds/belt-buckle").then((file) => file.beltBuckleSound),
  "bird-chirp": () => import("./sounds/bird-chirp").then((file) => file.birdChirpSound),
  bongo: () => import("./sounds/bongo").then((file) => file.bongoSound),
  "book-cover": () => import("./sounds/book-cover").then((file) => file.bookCoverSound),
  "book-down": () => import("./sounds/book-down").then((file) => file.bookDownSound),
  "book-pile": () => import("./sounds/book-pile").then((file) => file.bookPileSound),
  "bubble-wrap": () => import("./sounds/bubble-wrap").then((file) => file.bubbleWrapSound),
  "button-press": () => import("./sounds/button-press").then((file) => file.buttonPressSound),
  "card-drop": () => import("./sounds/card-drop").then((file) => file.cardDropSound),
  "card-lay": () => import("./sounds/card-lay").then((file) => file.cardLaySound),
  "card-lift": () => import("./sounds/card-lift").then((file) => file.cardLiftSound),
  "card-place": () => import("./sounds/card-place").then((file) => file.cardPlaceSound),
  "card-slide": () => import("./sounds/card-slide").then((file) => file.cardSlideSound),
  "card-slide-long": () => import("./sounds/card-slide-long").then((file) => file.cardSlideLongSound),
  "card-slide-rough": () => import("./sounds/card-slide-rough").then((file) => file.cardSlideRoughSound),
  "card-slide-short": () => import("./sounds/card-slide-short").then((file) => file.cardSlideShortSound),
  "card-slide-soft": () => import("./sounds/card-slide-soft").then((file) => file.cardSlideSoftSound),
  "card-slide-stop": () => import("./sounds/card-slide-stop").then((file) => file.cardSlideStopSound),
  "card-snap": () => import("./sounds/card-snap").then((file) => file.cardSnapSound),
  "card-tap": () => import("./sounds/card-tap").then((file) => file.cardTapSound),
  "cards-away": () => import("./sounds/cards-away").then((file) => file.cardsAwaySound),
  "cards-gather": () => import("./sounds/cards-gather").then((file) => file.cardsGatherSound),
  "cards-push": () => import("./sounds/cards-push").then((file) => file.cardsPushSound),
  "cards-riffle": () => import("./sounds/cards-riffle").then((file) => file.cardsRiffleSound),
  "cards-shuffle": () => import("./sounds/cards-shuffle").then((file) => file.cardsShuffleSound),
  "cards-square": () => import("./sounds/cards-square").then((file) => file.cardsSquareSound),
  "cat-meow": () => import("./sounds/cat-meow").then((file) => file.catMeowSound),
  "chip-lay": () => import("./sounds/chip-lay").then((file) => file.chipLaySound),
  "chips-touch": () => import("./sounds/chips-touch").then((file) => file.chipsTouchSound),
  clave: () => import("./sounds/clave").then((file) => file.claveSound),
  "clip-snap": () => import("./sounds/clip-snap").then((file) => file.clipSnapSound),
  "clock-escape": () => import("./sounds/clock-escape").then((file) => file.clockEscapeSound),
  "clock-tick": () => import("./sounds/clock-tick").then((file) => file.clockTickSound),
  "cloth-pat": () => import("./sounds/cloth-pat").then((file) => file.clothPatSound),
  "cloth-rustle": () => import("./sounds/cloth-rustle").then((file) => file.clothRustleSound),
  coin: () => import("./sounds/coin").then((file) => file.coinSound),
  "coin-ring": () => import("./sounds/coin-ring").then((file) => file.coinRingSound),
  "coins-handful": () => import("./sounds/coins-handful").then((file) => file.coinsHandfulSound),
  "coins-settle": () => import("./sounds/coins-settle").then((file) => file.coinsSettleSound),
  "dart-hit": () => import("./sounds/dart-hit").then((file) => file.dartHitSound),
  "dice-land": () => import("./sounds/dice-land").then((file) => file.diceLandSound),
  "dice-roll": () => import("./sounds/dice-roll").then((file) => file.diceRollSound),
  "disk-spin": () => import("./sounds/disk-spin").then((file) => file.diskSpinSound),
  "dog-bark": () => import("./sounds/dog-bark").then((file) => file.dogBarkSound),
  "door-handle": () => import("./sounds/door-handle").then((file) => file.doorHandleSound),
  "door-knock": () => import("./sounds/door-knock").then((file) => file.doorKnockSound),
  "door-latch": () => import("./sounds/door-latch").then((file) => file.doorLatchSound),
  "door-shut": () => import("./sounds/door-shut").then((file) => file.doorShutSound),
  "drawer-shut": () => import("./sounds/drawer-shut").then((file) => file.drawerShutSound),
  "drawer-wood": () => import("./sounds/drawer-wood").then((file) => file.drawerWoodSound),
  "drill-run": () => import("./sounds/drill-run").then((file) => file.drillRunSound),
  "engine-diesel": () => import("./sounds/engine-diesel").then((file) => file.engineDieselSound),
  "engine-start": () => import("./sounds/engine-start").then((file) => file.engineStartSound),
  "fingers-scuttle": () => import("./sounds/fingers-scuttle").then((file) => file.fingersScuttleSound),
  "flag-flap": () => import("./sounds/flag-flap").then((file) => file.flagFlapSound),
  "fork-plate": () => import("./sounds/fork-plate").then((file) => file.forkPlateSound),
  "fridge-open": () => import("./sounds/fridge-open").then((file) => file.fridgeOpenSound),
  "fridge-shut": () => import("./sounds/fridge-shut").then((file) => file.fridgeShutSound),
  "gas-ignite": () => import("./sounds/gas-ignite").then((file) => file.gasIgniteSound),
  gavel: () => import("./sounds/gavel").then((file) => file.gavelSound),
  "glass-tap": () => import("./sounds/glass-tap").then((file) => file.glassTapSound),
  "glasses-touch": () => import("./sounds/glasses-touch").then((file) => file.glassesTouchSound),
  "hammer-nail": () => import("./sounds/hammer-nail").then((file) => file.hammerNailSound),
  "hands-clap": () => import("./sounds/hands-clap").then((file) => file.handsClapSound),
  "heart-dub": () => import("./sounds/heart-dub").then((file) => file.heartDubSound),
  "heart-lub": () => import("./sounds/heart-lub").then((file) => file.heartLubSound),
  "heavy-switch": () => import("./sounds/heavy-switch").then((file) => file.heavySwitchSound),
  "ice-cubes": () => import("./sounds/ice-cubes").then((file) => file.iceCubesSound),
  "key-in": () => import("./sounds/key-in").then((file) => file.keyInSound),
  "key-turn": () => import("./sounds/key-turn").then((file) => file.keyTurnSound),
  "keyboard-key": () => import("./sounds/keyboard-key").then((file) => file.keyboardKeySound),
  "knife-cut": () => import("./sounds/knife-cut").then((file) => file.knifeCutSound),
  "knuckle-crack": () => import("./sounds/knuckle-crack").then((file) => file.knuckleCrackSound),
  "lamp-switch": () => import("./sounds/lamp-switch").then((file) => file.lampSwitchSound),
  "laptop-key": () => import("./sounds/laptop-key").then((file) => file.laptopKeySound),
  "leather-grab": () => import("./sounds/leather-grab").then((file) => file.leatherGrabSound),
  "leather-strap": () => import("./sounds/leather-strap").then((file) => file.leatherStrapSound),
  "leaves-rustle": () => import("./sounds/leaves-rustle").then((file) => file.leavesRustleSound),
  lever: () => import("./sounds/lever").then((file) => file.leverSound),
  "lid-open": () => import("./sounds/lid-open").then((file) => file.lidOpenSound),
  "lid-shut": () => import("./sounds/lid-shut").then((file) => file.lidShutSound),
  "lighter-spark": () => import("./sounds/lighter-spark").then((file) => file.lighterSparkSound),
  "marker-board": () => import("./sounds/marker-board").then((file) => file.markerBoardSound),
  "marker-line": () => import("./sounds/marker-line").then((file) => file.markerLineSound),
  "match-strike": () => import("./sounds/match-strike").then((file) => file.matchStrikeSound),
  "metal-click": () => import("./sounds/metal-click").then((file) => file.metalClickSound),
  "metal-latch": () => import("./sounds/metal-latch").then((file) => file.metalLatchSound),
  "owl-hoot": () => import("./sounds/owl-hoot").then((file) => file.owlHootSound),
  "page-over": () => import("./sounds/page-over").then((file) => file.pageOverSound),
  "page-turn": () => import("./sounds/page-turn").then((file) => file.pageTurnSound),
  "panel-switch": () => import("./sounds/panel-switch").then((file) => file.panelSwitchSound),
  "paper-crumple": () => import("./sounds/paper-crumple").then((file) => file.paperCrumpleSound),
  "paper-flick": () => import("./sounds/paper-flick").then((file) => file.paperFlickSound),
  "paper-rip": () => import("./sounds/paper-rip").then((file) => file.paperRipSound),
  "pen-cap": () => import("./sounds/pen-cap").then((file) => file.penCapSound),
  "pen-click": () => import("./sounds/pen-click").then((file) => file.penClickSound),
  "pencil-firm": () => import("./sounds/pencil-firm").then((file) => file.pencilFirmSound),
  "pencil-long": () => import("./sounds/pencil-long").then((file) => file.pencilLongSound),
  "pencil-quick": () => import("./sounds/pencil-quick").then((file) => file.pencilQuickSound),
  "pencil-short": () => import("./sounds/pencil-short").then((file) => file.pencilShortSound),
  "person-giggle": () => import("./sounds/person-giggle").then((file) => file.personGiggleSound),
  "phone-bell": () => import("./sounds/phone-bell").then((file) => file.phoneBellSound),
  "phone-buzz": () => import("./sounds/phone-buzz").then((file) => file.phoneBuzzSound),
  "piano-note": () => import("./sounds/piano-note").then((file) => file.pianoNoteSound),
  "plate-set": () => import("./sounds/plate-set").then((file) => file.plateSetSound),
  "popper-bang": () => import("./sounds/popper-bang").then((file) => file.popperBangSound),
  "popper-bits": () => import("./sounds/popper-bits").then((file) => file.popperBitsSound),
  "popper-pop": () => import("./sounds/popper-pop").then((file) => file.popperPopSound),
  "pot-lid": () => import("./sounds/pot-lid").then((file) => file.potLidSound),
  "power-switch": () => import("./sounds/power-switch").then((file) => file.powerSwitchSound),
  "printer-feed": () => import("./sounds/printer-feed").then((file) => file.printerFeedSound),
  "rain-roof": () => import("./sounds/rain-roof").then((file) => file.rainRoofSound),
  ratchet: () => import("./sounds/ratchet").then((file) => file.ratchetSound),
  "record-scratch": () => import("./sounds/record-scratch").then((file) => file.recordScratchSound),
  "register-open": () => import("./sounds/register-open").then((file) => file.registerOpenSound),
  "relay-click": () => import("./sounds/relay-click").then((file) => file.relayClickSound),
  "rim-click": () => import("./sounds/rim-click").then((file) => file.rimClickSound),
  "rubber-squeak": () => import("./sounds/rubber-squeak").then((file) => file.rubberSqueakSound),
  "saucer-set": () => import("./sounds/saucer-set").then((file) => file.saucerSetSound),
  "screw-turn": () => import("./sounds/screw-turn").then((file) => file.screwTurnSound),
  "shower-run": () => import("./sounds/shower-run").then((file) => file.showerRunSound),
  "shutter-close": () => import("./sounds/shutter-close").then((file) => file.shutterCloseSound),
  "shutter-open": () => import("./sounds/shutter-open").then((file) => file.shutterOpenSound),
  "snare-drum": () => import("./sounds/snare-drum").then((file) => file.snareDrumSound),
  "snow-step": () => import("./sounds/snow-step").then((file) => file.snowStepSound),
  "sofa-sit": () => import("./sounds/sofa-sit").then((file) => file.sofaSitSound),
  "soft-ding": () => import("./sounds/soft-ding").then((file) => file.softDingSound),
  "spoon-cup": () => import("./sounds/spoon-cup").then((file) => file.spoonCupSound),
  stapler: () => import("./sounds/stapler").then((file) => file.staplerSound),
  "step-concrete": () => import("./sounds/step-concrete").then((file) => file.stepConcreteSound),
  "step-heel": () => import("./sounds/step-heel").then((file) => file.stepHeelSound),
  "step-tile": () => import("./sounds/step-tile").then((file) => file.stepTileSound),
  "string-pluck": () => import("./sounds/string-pluck").then((file) => file.stringPluckSound),
  "table-knock": () => import("./sounds/table-knock").then((file) => file.tableKnockSound),
  "tom-drum": () => import("./sounds/tom-drum").then((file) => file.tomDrumSound),
  "typewriter-key": () => import("./sounds/typewriter-key").then((file) => file.typewriterKeySound),
  "washer-spin": () => import("./sounds/washer-spin").then((file) => file.washerSpinSound),
  "water-drop": () => import("./sounds/water-drop").then((file) => file.waterDropSound),
  "water-plop": () => import("./sounds/water-plop").then((file) => file.waterPlopSound),
  "weight-down": () => import("./sounds/weight-down").then((file) => file.weightDownSound),
  "wheel-spin": () => import("./sounds/wheel-spin").then((file) => file.wheelSpinSound),
  "wheels-roll": () => import("./sounds/wheels-roll").then((file) => file.wheelsRollSound),
  "window-tap": () => import("./sounds/window-tap").then((file) => file.windowTapSound),
  "wood-knock": () => import("./sounds/wood-knock").then((file) => file.woodKnockSound),
  "wrench-click": () => import("./sounds/wrench-click").then((file) => file.wrenchClickSound),
}

let scores = SCORES
let recordings = SOUNDS

function add(more: MoreSounds) {
  scores = { ...scores, ...more.scores }
  recordings = { ...recordings, ...more.recordings }
}

/* More than this at once is a heap of noise. The oldest makes room. */
const VOICES = 3
/* The same sound again within this many milliseconds is one press that came twice. */
const TWICE = 60
/* A browser that is this slow to wake up, in milliseconds, has missed the press. Silence is better than a late sound. */
const LATE = 1000
/* After this long without a sound the context goes to sleep. */
const IDLE = 15_000
/* The files are soft, so that three of them fit. This is what full volume does to them. */
const FULL = 2.4

type Voice = { name: string; sources: AudioBufferSourceNode[]; gain: GainNode }
/** `first` is when something is heard first, and `skip` how much silence the browser added in front of it, both in seconds. */
type Ready = { buffer: AudioBuffer; first: number; skip: number; hit: number }
/** One recording at its moment. Without a cue it is a whole sound by itself. */
type Note = Ready & { cue?: IconCue }

const made = new Map<string, Promise<Ready>>()
const lastPlayed = new Map<string, number>()
let voices: Voice[] = []
/* The ones that fade. Without something that holds on to it, Chrome can throw a recording away before it says that it has ended. */
const fading = new Set<Voice>()
let context: AudioContext | undefined
let master: GainNode | undefined
let echo: ConvolverNode | undefined
let volume = 0.7
let idle: ReturnType<typeof setTimeout> | undefined
let quiet = 0

/** Whether this browser can play sound at all. False on a server. */
const canPlay = () => typeof AudioContext !== "undefined" && typeof OfflineAudioContext !== "undefined"

/* Firefox can freeze the whole page for good when it is asked for outputLatency, mostly just after the sound has opened. This is about what it answers. */
const FIREFOX = 0.04

/** How long a sound takes from here to the ear, in seconds. */
const earOf = (now: AudioContext) => ("mozInnerScreenX" in window ? FIREFOX : now.outputLatency || now.baseLatency || 0)

/* The ear hears steps of a volume as even when it is squared. */
const levelOf = (value: number) => (Number.isFinite(value) ? Math.min(1, Math.max(0, value)) ** 2 * FULL : 0)

/** A small room, made here and not downloaded: 0.4 seconds, over before the next press. Each side answers on both sides, and mostly on its own, so left stays left. */
function roomOf(rate: number) {
  const long = 0.42
  const from = Math.floor(0.007 * rate)
  const length = from + Math.ceil(long * rate)
  const room = new AudioBuffer({ numberOfChannels: 4, length, sampleRate: rate })
  let seed = 7
  /* The same room on every visit. */
  const noise = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 2147483648 - 1
  for (let channel = 0; channel < 4; channel++) {
    const data = room.getChannelData(channel)
    let one = 0
    let two = 0
    let low = 0
    let energy = 0
    for (let i = from; i < length; i++) {
      const t = (i - from) / rate
      /* The walls take the high tones first. */
      const open = 1 - Math.exp((-2 * Math.PI * (500 + 6500 * Math.exp((-3 * t) / long))) / rate)
      one += open * (noise() - one)
      two += open * (one - two)
      low += 0.03 * (two - low)
      data[i] = ((two - low) * Math.exp((-6.9 * t) / long) * Math.min(1, t / 0.004) * Math.min(1, (length - i) / (0.02 * rate))) / Math.sqrt(open)
      energy += data[i] ** 2
    }
    const level = (channel === 1 || channel === 2 ? 0.155 : 0.496) / Math.sqrt(energy)
    for (let i = from; i < length; i++) data[i] *= level
  }
  return room
}

/** The one context of the page. Three loud sounds together bend softly at the top, so they never clip. */
function wake() {
  if (!context) {
    context = new AudioContext({ latencyHint: "interactive" })
    master = new GainNode(context, { gain: levelOf(volume) })
    const curve = Float32Array.from({ length: 1025 }, (_, i) => {
      const x = i / 512 - 1
      const over = Math.abs(x) - 0.6
      return over > 0 ? Math.sign(x) * (0.6 + 0.35 * Math.tanh(over / 0.35)) : x
    })
    echo = new ConvolverNode(context, { buffer: roomOf(context.sampleRate), disableNormalization: true })
    echo.connect(master)
    master.connect(new WaveShaperNode(context, { curve })).connect(context.destination)
  }
  return context
}

function setVolume(value: number) {
  volume = value
  if (context && master) master.gain.setTargetAtTime(levelOf(value), context.currentTime, 0.015)
}

/** When something is heard first, in seconds. */
function firstIn(buffer: AudioBuffer) {
  const ears = Array.from({ length: buffer.numberOfChannels }, (_, ear) => buffer.getChannelData(ear))
  const loudest = ears.reduce((most, ear) => ear.reduce((peak, x) => Math.max(peak, Math.abs(x)), most), 0)
  const at = ears[0].findIndex((_, i) => ears.some((ear) => Math.abs(ear[i]) > loudest / 10))
  return Math.max(0, at) / buffer.sampleRate
}

async function read(name: string, file: string | undefined): Promise<Ready> {
  /* Reading a file is no sound, so it needs no press. */
  const reader = new OfflineAudioContext(2, 1, 44100)
  if (file) {
    const answer = await fetch(file)
    if (!answer.ok) throw new Error(`No sound at ${file}`)
    const buffer = await reader.decodeAudioData(await answer.arrayBuffer())
    return { buffer, first: firstIn(buffer), skip: 0, hit: 0 }
  }
  const { at, hit = at, mp3 } = await recordings[name]()
  const buffer = await reader.decodeAudioData(Uint8Array.from(atob(mp3), (letter) => letter.charCodeAt(0)).buffer)
  const first = firstIn(buffer)
  /* Safari leaves the empty start of an MP3 in, which is 25 milliseconds. */
  return { buffer, first, skip: first - at / 1000, hit: first + (hit - at) / 1000 }
}

/** Gets a sound ready, so a press plays it at once. `file` is the address of one of your own. */
function prepare(name: string, file?: string): Promise<Note[]> | undefined {
  if (!canPlay()) return
  const ready =
    file || !Object.hasOwn(scores, name)
      ? one(name, file)?.then((only) => [only])
      : Promise.all(scores[name].map(async (cue) => ({ ...(await one(cue.sound)!), cue })))
  /* Whoever plays it hears of a failure. Whoever only gets it ready need not. */
  ready?.catch(() => {})
  return ready
}

/** Reads one recording, once. */
function one(name: string, file?: string) {
  if (!file && !Object.hasOwn(recordings, name)) return
  const key = file ?? name
  let ready = made.get(key)
  if (!ready) {
    ready = read(name, file)
    /* A long visit to the icon gallery must not keep every decoded MP3 in memory. */
    if (made.size >= 32) made.delete(made.keys().next().value!)
    made.set(key, ready)
    /* A sound that can't be read is tried again the next time. */
    ready.catch(() => {
      if (made.get(key) === ready) made.delete(key)
    })
  }
  return ready
}

function stop(voice: Voice) {
  if (!context) return
  voice.gain.gain.setTargetAtTime(0, context.currentTime, 0.008)
  for (const source of voice.sources) source.stop(context.currentTime + 0.06)
  voices = voices.filter((one) => one !== voice)
  fading.add(voice)
}

/** Fades out all that plays, and what was about to. */
function hush() {
  quiet++
  voices.forEach(stop)
}

function rest() {
  clearTimeout(idle)
  idle = setTimeout(() => {
    if (!voices.length) void context?.suspend().catch(() => {})
  }, IDLE)
}

/** When a recording begins, how far in and how fast, in seconds after the press. */
function place({ first, skip, hit, cue }: Note) {
  if (!cue) return { at: -skip, rate: 1, first }
  const rate = cue.rate ?? 1
  return { at: cue.at / 1000 - hit / rate, rate, first }
}

/** Puts one recording in a voice. `shift` is how much of the time after the press is gone. */
function sound(now: AudioContext, note: Note, shift: number, into: GainNode) {
  const { cue, buffer } = note
  const { at, rate, first } = place(note)
  const source = new AudioBufferSourceNode(now, { buffer, playbackRate: rate })
  const wait = at - shift
  const start = now.currentTime + Math.max(0, wait)
  /* Too late for its beginning, it comes in part way, so its hit is still on the movement. A file of your own is never cut. */
  const furthest = cue ? Math.max(first, note.hit - 0.02) : first
  const from = Math.min(Math.max(0, -wait * rate), furthest)
  source.start(start, from)
  if (!cue) {
    source.connect(into)
    return source
  }
  const { gain: level = 1, pan = 0, from: origin, weight = 0 } = cue
  /* When its hit is heard. */
  const landed = start + (note.hit - from) / rate
  const gain = new GainNode(now, { gain: level })
  /* A cut in the middle would click. */
  if (from > first) gain.gain.setValueAtTime(0, start).linearRampToValueAtTime(level, start + 0.008)
  let last: AudioNode = source.connect(gain)
  if (weight) {
    const light = weight < 0
    last = last
      .connect(new BiquadFilterNode(now, { type: "lowshelf", frequency: 420, gain: weight * (light ? 14 : 5) }))
      .connect(new BiquadFilterNode(now, { type: "highshelf", frequency: 2200, gain: weight * (light ? -6 : -9) }))
  }
  const spot = new StereoPannerNode(now, { pan: origin ?? pan })
  if (origin !== undefined) {
    /* It is on its way while it is heard, and it has arrived just after the hit. */
    spot.pan.setValueAtTime(origin, Math.max(start, landed - 0.07)).linearRampToValueAtTime(pan, Math.max(start + 0.01, landed + 0.045))
  }
  last.connect(spot).connect(into)
  if (cue.hold) {
    const held = landed + cue.hold / 1000
    gain.gain.setTargetAtTime(0, held, 0.03)
    source.stop(held + 0.25)
  }
  return source
}

/** Call it from a press. With `still` nothing moves, so the sound starts at once. True when it plays. */
async function play(name: string, { file, still = false }: { file?: string; still?: boolean } = {}) {
  const asked = performance.now()
  const ready = prepare(name, file)
  if (!ready || asked - (lastPlayed.get(name) ?? -TWICE) < TWICE) return false
  lastPlayed.set(name, asked)
  const round = quiet
  try {
    const now = wake()
    /* It must not go to sleep while this one is still being read. */
    clearTimeout(idle)
    /* Asked for before anything is awaited, or Safari does not see it as part of the press. */
    const awake = now.state === "running" ? undefined : now.resume()
    const [notes] = await Promise.all([ready, awake])
    if (round !== quiet || performance.now() - asked > LATE) {
      rest()
      return false
    }
    voices.filter((voice) => voice.name === name).forEach(stop)
    while (voices.length >= VOICES) stop(voices[0])

    const gain = new GainNode(now)
    gain.connect(master!)
    /* A file of your own sounds the way it was made. */
    if (notes[0].cue) gain.connect(echo!)
    /* Waking up and the way to the ear take a moment. It starts that much further on, so it meets the motion. */
    const late = (performance.now() - asked) / 1000 + earOf(now)
    /* With nothing to wait for, the first thing that is heard comes at once. */
    const soonest = Math.min(...notes.map((note) => place(note)).map(({ at, first, rate }) => at + first / rate))
    const sources = notes.map((note) => sound(now, note, still ? soonest : late, gain))
    const voice: Voice = { name, sources, gain }
    voices.push(voice)
    let playing = sources.length
    for (const source of sources) {
      source.onended = () => {
        source.disconnect()
        if (--playing) return
        gain.disconnect()
        voices = voices.filter((other) => other !== voice)
        fading.delete(voice)
        if (!voices.length) rest()
      }
    }
    return true
  } catch {
    /* No way to play sound here. The press itself has worked. */
    rest()
    return false
  }
}

export { SOUNDS, add, hush, play, prepare, setVolume }
export type { IconSound, MoreSounds }
