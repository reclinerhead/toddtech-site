export type ProjectStatus =
  | "live"
  | "in-development"
  | "coming-soon"
  | "private";

export interface Screenshot {
  src: string;
  alt: string;
  title?: string;
  caption?: string;
  width: number;
  height: number;
}

export interface AIIntegration {
  name: string;
  provider: string;
  description: string;
}

export interface DesignDecision {
  title: string;
  body: string;
}

/** A self-hosted walkthrough video. Width and height set the frame's aspect ratio. */
export interface Video {
  src: string;
  poster: string;
  title: string;
  width: number;
  height: number;
  /**
   * Plays muted and looped while on screen, unless the reader prefers reduced
   * motion. Only for short clips; the long walkthroughs wait for a click.
   */
  autoplay?: boolean;
}

/** A short showcase of a headline feature, shown above the how-it-works video. */
export interface FeatureVideo extends Video {
  /** Small kicker over the heading, e.g. "New: The Feeder". */
  kicker: string;
  heading: string;
  lede: string;
}

/** One bullet of an Overview feature list: a bold lead-in and a sentence or two. */
export interface Feature {
  title: string;
  body: string;
}

/** One page of a project that anonymous visitors can open, no account needed. */
export interface PublicPage {
  /** Short line above the title, e.g. the utility or organization the page covers. */
  eyebrow: string;
  title: string;
  description: string;
  url: string;
}

export interface PublicPages {
  heading: string;
  intro: string;
  pages: PublicPage[];
  /** Small print naming the records behind every finding on the pages. */
  sourcesNote?: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  /** Overview paragraphs. Omitted on projects whose how-it-works video tells the story. */
  description?: string[];
  /** Overview feature list, rendered as bullets after the description paragraphs. */
  features?: Feature[];
  thumbnail: Screenshot;
  heroImage?: Screenshot;
  /** The app itself, shown at the foot of the hero when `heroImage` is art rather than a screenshot. */
  appScreenshot?: Screenshot;
  screenshots: Screenshot[];
  tags: string[];
  techStack: string[];
  aiIntegrations?: AIIntegration[];
  designDecisions?: DesignDecision[];
  /** Live pages open to anonymous visitors. Renders a section under the how-it-works video when present. */
  publicPages?: PublicPages;
  /** Headline-feature showcase. Renders under the hero, above the how-it-works video. */
  featureVideo?: FeatureVideo;
  /** Architecture walkthrough. Renders under the hero, after any feature video. */
  howItWorksVideo?: Video;
  /** UI walkthrough. Renders in the gallery's slot, after Overview. */
  tourVideo?: Video;
  liveUrl?: string;
  liveUrlLabel?: string;
  liveUrlNote?: string;
  repoUrl?: string;
  status: ProjectStatus;
  order: number;
}

const aviaryHero: Screenshot = {
  src: "/images/aviary/hero-jay.jpg",
  alt: "A blue jay perched on a monitor showing The Aviary's Blue Jay species page, on a weathered table in autumn woods, a hand pointing at the screen",
  width: 1728,
  height: 1152,
};

const aviaryDashboard: Screenshot = {
  src: "/images/aviary/dashboard.png",
  alt: "The Aviary dashboard: life list, live arrivals ticker, and new-arrival cards",
  width: 1395,
  height: 1236,
};

const echoesThumbnail: Screenshot = {
  src: "/images/echoes-mainpage.png",
  alt: "Échoes home view: the ask-me-anything box with suggested prompts, and the recently added photos, stories, and people",
  width: 1673,
  height: 1272,
};

const hearthHero: Screenshot = {
  src: "/images/hearth/hero-home.jpg",
  alt: "An illustrated house overlaid with Hearth callout cards: home facts, air and water quality, ground risk, and the furnace, water heater, washer, and dishwasher with model, age, and next maintenance",
  width: 1872,
  height: 1056,
};

const conservatoryHero: Screenshot = {
  src: "/images/conservatory/0-hero.jpg",
  alt: "The Conservatory's life list: plant cards with common and scientific names, filters by place, recently added species, and the collection at a glance",
  width: 1600,
  height: 1075,
};

const quarryHero: Screenshot = {
  src: "/images/quarry/0-hero.jpg",
  alt: "The Quarry's home page: a morning greeting, the stone collection as photo cards with filters, the newest additions, and the household's Mohs scale",
  width: 1600,
  height: 1125,
};

export const projects: Project[] = [
  {
    slug: "aviary",
    title: "The Aviary",
    tagline:
      "Always-on acoustic bird identification at the edge, and a live 3D feeder that lets you watch your yard: every bird the three monitoring stations hear flies in, perches and sings its own recording, in the yard's real weather, beside a living life list with AI-written field notes.",
    description: [
      "The Aviary is the public face of a wildlife-monitoring platform that listens to the yard around the clock. An always-on listener service pulls live audio from outdoor microphones, runs Cornell's BirdNET classifier on every 3-second window, and files each accepted detection into an append-only bird record: a life list of every species ever heard (its first-heard moment and first recording preserved forever), one curated audio clip per visit, and the visit history behind them. The Aviary web app presents that record as something a family actually wants to open: a life-list grid of species tiles, a live ticker of arrivals with inline clip playback, and per-species profile pages with portraits, visit-rhythm charts, and AI-written field notes.",
    ],
    features: [
      {
        title: "Listens around the clock.",
        body: "Three stations identify every bird they hear, three seconds at a time, day and night.",
      },
      {
        title: "A life list that never forgets.",
        body: "Every species ever heard, with its first-heard moment and first recording kept forever, and a flyway life list across all the stations.",
      },
      {
        title: "Live arrivals.",
        body: "A ticker of birds as they are heard, each visit's recording a tap away, and a banner when a rare visitor drops in.",
      },
      {
        title: "The Feeder, a live 3D yard.",
        body: "Every bird heard flies in, perches, pecks at seed and sings its own recording. Woodpeckers cling to a swinging suet cage, turkeys, pheasants and ducks walk in on the ground, and geese heard overhead fly across the sky.",
      },
      {
        title: "The yard's real weather.",
        body: "Rain, snow that piles up on the feeder, wind that sways the suet cage, light from dawn to night, and the real temperature on the thermometer.",
      },
      {
        title: "Birds that answer each other.",
        body: "Birds at the feeder turn and reply to each other's songs, over a soft bed of wind, rain, and the clink of the suet cage.",
      },
      {
        title: "Never a dull feeder.",
        body: "On a quiet day the Feeder replays the day's busy spells, and rare visitors and first-ever sightings get replays of their own.",
      },
      {
        title: "Species profiles.",
        body: "Portraits, visit-rhythm charts, and a tap-a-bird card with each species' best song.",
      },
      {
        title: "Field notes written by AI, checked by math.",
        body: "Two short essays per species, on its daily rhythm and on how weather moves its odds. Every number is computed first, so the AI never invents one.",
      },
      {
        title: "Hyperlocal weather.",
        body: "A weather station on the property logs wind, temperature, and rain every five minutes; stations without one fall back to a weather service.",
      },
      {
        title: "A question of the week.",
        body: "A bird quiz built from the yard's own record.",
      },
    ],
    thumbnail: aviaryDashboard,
    heroImage: aviaryHero,
    appScreenshot: aviaryDashboard,
    // A short silent-by-default loop of the Feeder leads; two Claude Design
    // videos carry the architecture and the UI tour, in place of the
    // spec-sheet diagram and the captioned screenshot grid.
    featureVideo: {
      src: "/video/aviary/feeder.mp4",
      poster: "/video/aviary/feeder-poster.jpg",
      title: "The Feeder, a live 3D feeder scene",
      width: 1920,
      height: 1080,
      autoplay: true,
      kicker: "New: The Feeder",
      heading: "Watch the yard, live",
      lede: "Every bird a station hears flies in, perches, and sings its own recording, in the yard's real weather. Turn the sound on to hear them.",
    },
    howItWorksVideo: {
      src: "/video/aviary/how-it-works.mp4",
      poster: "/video/aviary/how-it-works-poster.jpg",
      title: "How it works",
      width: 1280,
      height: 720,
    },
    tourVideo: {
      src: "/video/aviary/guided-tour.mp4",
      poster: "/video/aviary/guided-tour-poster.jpg",
      title: "A guided tour",
      width: 1280,
      height: 720,
    },
    screenshots: [],
    tags: ["Edge ML", "BirdNET", "3D / WebGL", "Python", "Next.js", "MQTT"],
    techStack: [
      "Python",
      "BirdNET (Cornell Lab)",
      "YAMNet",
      "LiteRT",
      "NumPy DSP",
      "FFmpeg",
      "MQTT (Mosquitto)",
      "SQLite",
      "Ecowitt weather station",
      "OpenWeatherMap API",
      "Next.js (App Router)",
      "TypeScript",
      "Tailwind CSS",
      "Three.js (WebGL)",
      "Blender (Python-scripted models)",
      "Web Audio API",
      "Ollama (local LLM)",
      "systemd / Ubuntu",
      "Tailscale",
      "pytest / Vitest",
    ],
    designDecisions: [
      {
        title: "Nothing on the feeder is made up.",
        body: "Every bird in the Feeder was really heard minutes ago and sings its own recording. On a quiet day the scene replays real visits rather than inventing activity, and the weather, light, and temperature come from the station's own record. The animation is a way of showing the data, not decoration on top of it.",
      },
      {
        title:
          "The statistics are computed in Python; the LLM only narrates them.",
        body: "Hand any model raw event rows and ask for the pattern, and it invents percentages, invisibly. So every figure the field notes may speak is computed first (exposure-normalized visit rates against the species' own baseline, with confound controls for dawn hours and wind), stored as JSON beside the generated prose, and the model's only job is turning audited facts into two charming paragraphs. Auditing output against the stored stats caught the model inverting a direction and hedging from boilerplate; both were fixed in the prompt rather than by reaching for a bigger model.",
      },
      {
        title: "The best sensor is the one already installed.",
        body: "The home station pulls the audio track alone off the property's security cameras over RTSP; the cameras were already aimed at the yard, already powered, already networked. The station at my mom's proves the opposite end: a budget lavalier mic and the smallest PC that works. Audio sources live in a config registry keyed by kind, not by name, so adding a camera or retiring a mic is a data edit rather than a code change.",
      },
    ],
    liveUrlNote: "Runs privately on the family's own network; no public demo",
    status: "live",
    order: 1,
  },
  {
    slug: "echoes",
    title: "Échoes",
    tagline:
      "A private family archive you can talk to. Ask it about decades of photos and letters, and let the Family Researcher follow the trail from one record to the next.",
    // Written for a hiring audience, not an engineer about to deploy it: three
    // short paragraphs, the Family Researcher in the middle, no acronyms.
    description: [
      "Échoes is a private, invite-only archive built for one extended family. It gathers decades of vintage photos together with the letters, certificates, and clippings a family collects over the years, all in one place you can search and talk to. Only invited family members can get in, so the grandkids can ask the archive what they would once have asked an elder.",
      "Some questions cannot be answered by one search. Ask “who does Bertha's obituary mention that we don't have on record?” and the evidence is spread across letters, an obituary, and the family tree, with no single document matching the question. The Family Researcher handles those. It searches, looks people up, checks how they are related, and searches again from what it just found, narrating each step on screen. When it spots people or relationships the tree is missing, it proposes them, and a family member confirms each one before anything is saved.",
      "Underneath, every photo and document is read by AI when it is uploaded. Photos get a description and an estimated era, faces are matched across decades, and scanned pages become readable text. That is what lets the archive answer a question asked in plain English, even when the words do not match what is written on the page.",
    ],
    thumbnail: echoesThumbnail,
    heroImage: echoesThumbnail,
    screenshots: [
      {
        src: "/images/echoes/1-historian-chat.png",
        alt: "Échoes Family Historian answering “Who served in the war?” with a synthesized response, archive reference tiles, and suggested follow-up questions",
        title: "The Family Historian",
        caption:
          "Asking “Who served in the war?” returns an answer drawn from several records, a row of reference tiles linking to the exact photos and documents behind it, and suggested follow-up questions.",
        width: 997,
        height: 748,
      },
      {
        src: "/images/echoes/1b-researcher.png",
        alt: "Échoes Family Researcher following the trail on a multi-step question, narrating each search and lookup as it works",
        title: "The Family Researcher",
        caption:
          "The Historian's more capable sibling: given a question no single search can answer, it uses tools to search the archive, look people up, and check the family tree, then searches again from what it found, narrating every step. I have used it for real research on my own family history, and it works.",
        width: 1165,
        height: 1140,
      },
      {
        src: "/images/echoes/2-photos.png",
        alt: "Échoes photo archive filtered to the Schillie family, with family, era, and theme filter pills, a search box, and sort controls",
        title: "The photo archive",
        caption:
          "Every photo, filtered by family branch, decade, or theme, from gatherings and portraits to keepsakes and everyday moments. Each one is also searchable by what is in it and who is in it.",
        width: 1503,
        height: 1139,
      },
      {
        src: "/images/echoes/3-people.png",
        alt: "Échoes people directory, a grid of identified family members, each with a portrait cropped from archive photos",
        title: "People",
        caption:
          "Identified family members, each with a portrait cropped from a photo they appear in. The same person is matched across decades, even when they age almost beyond recognition.",
        width: 1372,
        height: 1265,
      },
      {
        src: "/images/echoes/4-person.png",
        alt: "Échoes person profile for Bertha Schillie, with a generated biography, photo and story counts, her photos, and relationships grouped by generation",
        title: "A person's profile",
        caption:
          "A single person's page: a generated biography, every photo and story they appear in, and their relationships grouped by generation, from grandparents through siblings and children. Every spelling and nickname resolves to one person.",
        width: 1480,
        height: 1152,
      },
      {
        src: "/images/echoes/4b-life-story.png",
        alt: "Échoes Create Biography dialog for Bertha Schillie, explaining how the printable Life Story is composed, with Download and Generate fresh buttons",
        title: "A person's life story",
        caption:
          "One click turns everything the archive knows about a person, their photos, documents, key dates, and family connections, into a typeset, printable life story, with every fact footnoted to the letter, clipping, or record it came from. It is the keepsake families spend weeks assembling by hand, or pay someone to produce, ready to share in a couple of minutes.",
        width: 882,
        height: 805,
      },
      {
        src: "/images/echoes/5-documents.png",
        alt: "Échoes Stories view, scanned letters and documents grouped into collections and individual documents",
        title: "Stories & documents",
        caption:
          "Scanned letters, journals, certificates, and clippings, sorted into collections like “Bertha's WW2 Letters” alongside standalone documents. Any upload containing a social security number is blocked before it is stored.",
        width: 1361,
        height: 1233,
      },
      {
        src: "/images/echoes/6-document-detail.png",
        alt: "Échoes document reader showing a 1944 Western Union telegram with a Historian summary and page-image / transcript toggle",
        title: "Document reader",
        caption:
          "A 1944 Western Union telegram reporting Pvt. Loren Schillie missing in action, with a summary up top and a toggle between the scanned page and its transcript. Questions asked here are answered from this document alone.",
        width: 1091,
        height: 1184,
      },
    ],
    tags: ["Next.js", "Supabase", "pgvector", "Agents", "xAI / Grok"],
    techStack: [
      "Next.js 16",
      "TypeScript",
      "Supabase",
      "pgvector",
      "Vercel AI SDK",
      "Vercel AI Gateway",
      "xAI / Grok",
      "Anthropic / Claude Opus",
      "OpenAI embeddings",
      "InsightFace (SCRFD)",
      "ONNX Runtime",
      "MediaPipe",
      "Tiptap",
      "Tailwind CSS",
    ],
    designDecisions: [
      {
        title: "Agent proposes, human approves, code writes.",
        body: "The Researcher never edits the family tree itself. After it answers, a separate pass compares the people the documents named against the tree and proposes what is missing, and a family member confirms, edits, or rejects each row before anything is written. An earlier version gave the model a tool to propose additions directly; it reliably skipped that step and sometimes claimed in prose to have done it. So proposing is no longer the model's to decide.",
      },
      {
        title: "The Historian answers once. The Researcher follows the trail.",
        body: "Both run on the same search underneath. The Historian searches once and answers. The Researcher loops, and every step of that loop is visible on screen and saved afterward, with a fixed limit on how many steps it may take before it has to conclude from what it found. Relationships like “great-great-grandfather” come from the family tree, not from the model counting generations.",
      },
      {
        title: "Think harder is a second model, not a longer prompt.",
        body: "After a standard run, a family member can send the exact same question to a stronger reasoning model. The button only appears when a different model is actually configured, so it never re-runs the same one and pretends to be deeper.",
      },
    ],
    // Deliberately terse, matching the Hearth grid: each card names one
    // capability and one constraint. Provider tags carry the vendor names.
    aiIntegrations: [
      {
        name: "Family Researcher agent",
        provider: "xAI / Grok + Anthropic / Claude Opus",
        description:
          "Multi-step search that plans, searches, checks the family tree, and searches again, showing each step live. Read-only: any proposed change to the tree goes to a person for review.",
      },
      {
        name: "Family Historian chat",
        provider: "xAI / Grok",
        description:
          "Conversational search across the whole archive, every answer linked to its source photos and documents. A document-scoped mode answers questions about only the page you are reading.",
      },
      {
        name: "Photo understanding",
        provider: "xAI / Grok + OpenAI embeddings",
        description:
          "Each photo gets a description, an estimated era, and a per-person signature so the same face can be found across decades of appearance changes.",
      },
      {
        name: "Document reading",
        provider: "xAI / Grok (vision)",
        description:
          "Scanned letters and records become searchable text. Uploads containing a social security number are blocked before they are stored.",
      },
      {
        name: "Search that understands meaning",
        provider: "Supabase pgvector + full-text search",
        description:
          "Meaning-based and keyword search combined, so a question in plain English finds the right records even when the words do not match.",
      },
    ],
    status: "live",
    order: 3,
  },
  {
    slug: "hearth",
    title: "Hearth",
    tagline:
      "The user manual your house never came with. Hearth turns photos, documents, and public records into the maintenance plan, inventory record, and historical archive your home has never had.",
    // No Overview section: the how-it-works video under the hero carries the
    // architecture, and the screenshots below carry the rest.
    thumbnail: hearthHero,
    heroImage: hearthHero,
    howItWorksVideo: {
      src: "/video/hearth/how-it-works.mp4",
      poster: "/video/hearth/how-it-works-poster.jpg",
      title: "How it works",
      width: 1280,
      height: 720,
    },
    screenshots: [
      {
        src: "/images/hearth/01-dashboard.png",
        alt: "Hearth dashboard with AI-generated architectural sketch, home facts, emergency video panel, and habitat findings preview",
        title: "Dashboard",
        caption:
          "The home view: an AI-generated architectural sketch of the property, the facts pulled from public records, an emergency video reference panel, and a live preview of the habitat findings. Every tile is real data, updating as background workflows finish.",
        width: 1600,
        height: 1000,
      },
      {
        src: "/images/hearth/02-onboarding-discovery.png",
        alt: "Hearth onboarding screen narrating live public-records lookups and habitat checks",
        title: "Onboarding discovery",
        caption:
          "The first run narrates its own work as it happens: public records first, then radon, Superfund proximity, flood zones, and water quality. Showing the work builds more trust than a spinner ever could.",
        width: 1600,
        height: 1000,
      },
      {
        src: "/images/hearth/03-smart-uploader.png",
        alt: "Hearth Smart Uploader extracting structured fields from an appliance nameplate photo",
        title: "Smart Uploader",
        caption:
          "A photo of an appliance nameplate becomes a structured inventory record, with a review step between the extraction and the save. The same uploader takes multi-page service receipts.",
        width: 1600,
        height: 1000,
      },
      {
        src: "/images/hearth/04-inventory-detail.png",
        alt: "Hearth inventory detail page with extracted facts, Research this model panel, and decoded manufactured date",
        title: "Inventory detail",
        caption:
          "Each appliance gets its own page: the extracted facts, an on-demand “Research this model” panel that streams a grounded summary of service life and maintenance, and a manufactured-date tile decoded from the serial number.",
        width: 1600,
        height: 1000,
      },
      {
        src: "/images/hearth/05-habitat-superfund.png",
        alt: "Hearth habitat finding for EPA Superfund proximity with tiered distance model and contaminant descriptions",
        title: "Habitat: Superfund proximity",
        caption:
          "The finding for a nearby Superfund site: distance tier, NPL status, and EPA's Community Involvement Coordinator for the site. Every contaminant listed carries a plain-language description of what it actually is.",
        width: 1600,
        height: 1000,
      },
      {
        src: "/images/hearth/06-water-quality.png",
        alt: "Hearth water quality awareness panel showing utility lookup, SDWIS violations, and lead/copper sample data",
        title: "Habitat: Water quality awareness",
        caption:
          "The compliance picture for the home's own water system: violation history, the contaminants detected against their federal action levels, and the actions Hearth recommends for this specific source.",
        width: 1600,
        height: 1000,
      },
      {
        src: "/images/hearth/06a-water-quality_matrix.png",
        alt: "Hearth remediation matrix mapping the home's detected water contaminants against filter technologies, with a recommended carbon-block plus reverse-osmosis combination",
        title: "Habitat: Remediation matrix",
        caption:
          "The water module's real output, built from the home's own 2024 Consumer Confidence Report: every contaminant actually detected in the supply, mapped against six filter technologies, detected rows highlighted. Hearth reads that grid into one specific recommendation, with certifications named and install and annual costs attached, so it points at a product the homeowner can buy rather than a generic “consider a filter.”",
        width: 876,
        height: 1097,
      },
      {
        src: "/images/hearth/07-maintenance-panel.png",
        alt: "Hearth maintenance panel with tiered tasks, cadences, and per-task reasoning",
        title: "Maintenance panel",
        caption:
          "A real maintenance plan for one appliance, tiered by urgency and scheduled by cadence: interval, seasonal, one-time, per-use. Every task carries its own reasoning.",
        width: 1600,
        height: 1000,
      },
      {
        src: "/images/hearth/08-task-detail.png",
        alt: "Hearth task detail showing a dishwasher cleaning task with hard-water habitat modifier tightening the cadence to monthly",
        title: "Task detail with cross-module reasoning",
        caption:
          "Every task is one tap from a “why this task” card. Here a dishwasher-cleaning cadence tightened from the usual one to two months down to monthly, because the water-quality module found hard water in the county, and the card says exactly that.",
        width: 1600,
        height: 1000,
      },
    ],
    tags: [
      "Next.js",
      "Supabase",
      "Vercel AI SDK",
      "Vercel Workflow",
      "xAI / Grok",
    ],
    techStack: [
      "Next.js 15+",
      "React 19",
      "TypeScript",
      "Turbopack",
      "Supabase",
      "PostgreSQL",
      "Vercel Workflow SDK",
      "Vercel AI SDK",
      "Vercel AI Gateway",
      "xAI / Grok 4.2",
      "Anthropic / Claude Haiku",
      "Perplexity / Sonar",
      "Mapbox",
      "ArcGIS REST",
      "Tailwind CSS",
    ],
    designDecisions: [
      {
        title:
          "JSONB columns earn promotion to real columns only when a query pattern demands it.",
        body: "The inventory and document tables both carry a `metadata` JSONB column for subtype-specific fields that don't need cross-row queries yet, things like vehicle VINs and plate states, pet microchip numbers, or a receipt's vendor and line items. When a query pattern finally needs one of those fields as a real column, say, aggregating values for an insurance valuation, that shape migrates out of JSONB into a column of its own. Until then, JSONB keeps the schema small and the path to a new feature short.",
      },
      {
        title: "Workflow errors are sorted into terminal vs. retryable.",
        body: "Hearth's durable jobs run on Vercel Workflows, where a naive policy retries every failure as if it were transient. Hearth instead marks its orchestrator-internal errors as non-retryable: constraint violations, missing entities, a failed write. Those surface a deterministic bug in about two seconds rather than grinding through roughly thirty seconds of pointless retries, while genuinely transient errors like a flaky EPA call or a gateway hiccup still retry. That one distinction turns the workflow layer into a fast feedback loop during development instead of a latency tax.",
      },
    ],
    // Deliberately terse: the video above already explains how these fit
    // together, so each card only has to name the call and its one constraint.
    aiIntegrations: [
      {
        name: "Vision extraction pipeline",
        provider: "Anthropic / Claude Haiku",
        description:
          "Reads appliance nameplates, multi-page service receipts, and identifying documents. Haiku for fast, cheap structured extraction; every output is bound by a Zod schema, with unit tests pinning the no-prompt-leak contract.",
      },
      {
        name: "Research this model",
        provider: "Perplexity / Sonar",
        description:
          "A web-grounded summary of an appliance's service life, maintenance needs, and known issues, routed through the Vercel AI Gateway. It streams section by section, so there is real content on screen within seconds.",
      },
      {
        name: "Serial-number decode",
        provider: "Reasoning model (env-driven)",
        description:
          "Decodes a manufacture date from the serial number when no install date is on file. The model has to name its rule, apply it, and return null rather than guess; only high-confidence decodes persist.",
      },
      {
        name: "Maintenance synthesis workflow",
        provider: "Vercel Workflow SDK",
        description:
          "A durable background job turns the appliance's research summary, the home's habitat findings, and its receipts into a scheduled plan. Each task is stored with its own cadence, anchor, modifiers, and reasoning.",
      },
      {
        name: "Habitat data integration",
        provider: "Mapbox + EPA + FEMA",
        description:
          "Mapbox address autofill feeds coordinates into EPA Envirofacts, FEMA NFHL, EPA's water-utility layer, and SDWIS. Shared per-state caches spread the cost of slow federal APIs across everyone in the same area.",
      },
      {
        name: "Activity logs and methodology transparency",
        provider: "In-house",
        description:
          "Every habitat finding emits a step-by-step log of what was queried, what came back, and how severity was decided. The classification rules themselves are published on an in-app methodology page.",
      },
    ],
    // The only pages on any project that an anonymous visitor can open, so
    // they get their own section right under the video.
    publicPages: {
      heading: "Public water quality findings",
      intro:
        "Hearth publishes a water quality profile for each city it serves, and these two are open to anyone, no account needed. Every number on them comes from EPA's Safe Drinking Water records and the utility's own published annual water quality report. Hearth reads those records the same way it does for the households it watches over, and shows its work. The tone is awareness, not alarm: it is the same report the utility already mails out, made easier to understand.",
      pages: [
        {
          eyebrow: "Kalamazoo Public Water Supply",
          title: "Kalamazoo, Michigan",
          description:
            "A groundwater system serving about 190,000 people. Five years of EPA violation history, the most recent lead and copper sampling, forever chemicals (PFAS) monitoring, and every contaminant the utility's annual reports list as detected, with the trend across the reports on file.",
          url: "https://hearth.toddtech.llc/water/kalamazoo-mi",
        },
        {
          eyebrow: "Portage Public Water Supply",
          title: "Portage, Michigan",
          description:
            "The neighboring city, on its own groundwater system. The same picture: EPA compliance record, lead and copper sampling, forever chemicals (PFAS) monitoring, and each detected contaminant shown against the limit its report measures it by.",
          url: "https://hearth.toddtech.llc/water/portage-mi",
        },
      ],
      sourcesNote:
        "Sources on every page: EPA's Safe Drinking Water Information System for violations and lead and copper sampling, and each utility's published annual water quality report, the Consumer Confidence Report it sends to customers, for everything detected in the supply. Hearth adds the plain-English reading and nothing else.",
    },
    status: "live",
    order: 2,
  },
  {
    slug: "conservatory",
    title: "The Conservatory",
    tagline:
      "A field guide to the plants you already own. Photograph a plant, confirm its name with one tap, and get a page that explains what it is, how to keep it alive, and which of your other plants it is related to.",
    // Written for a hiring audience: what it is and who it is for, how a plant
    // gets in, then what the household gets back. Vendor names stay in the tags.
    description: [
      "The Conservatory is a living inventory of the plants in one family, built for three gardeners who each tried to keep a list on paper and gave up. One raises around 150 succulents and cacti under a grow light; two keep large flower beds outdoors. Photos taken on a phone go in, and the app does the bookkeeping: what the plant is, where it lives, when it arrived, and every photo of it since.",
      "Adding a plant starts with a photo. A small worker on the home server sends it to an identification service trained on tens of millions of labeled plant photos, and a few seconds later the owner sees the best few candidates. One tap names it, typing the name from the nursery tag overrides it, and any mistake can be undone. Nothing enters the collection without a person confirming it.",
      "Once a species is named, the app builds its page: a summary and reference image, its place in the plant family tree, a care sheet written by AI for the household's climate zone, and every plant of that species the family owns. A printable QR tag goes on each pot, so a phone camera can answer “what is this, and when did I repot it?” Every gardening term on screen carries a small info mark that explains it in plain language, because the people using it have grown plants for decades without ever being told what a genus is.",
    ],
    thumbnail: conservatoryHero,
    heroImage: conservatoryHero,
    screenshots: [
      {
        src: "/images/conservatory/1-species.jpg",
        alt: "The Conservatory species page for Tree Aeonium 'Black Prince', with the family's own photo beside the reference image",
        title: "A page for every species",
        caption:
          "Each species leads with the family's own photo, with the reference image beside it. The name line keeps the nursery's variety name, because most of a succulent shelf is named on a tag, not in a field guide.",
        width: 1600,
        height: 950,
      },
      {
        src: "/images/conservatory/2-care-sheet.jpg",
        alt: "A six-part care sheet covering light, water, soil, hardiness, fertilizing, and dormancy, written for zone 6a",
        title: "A care sheet, written once",
        caption:
          "Light, water, soil, hardiness, feeding, and dormancy, written by AI once per species for the household's climate zone. Every figure it uses is kept with what it rests on, one tap away.",
        width: 1166,
        height: 956,
      },
      {
        src: "/images/conservatory/3-relatives.jpg",
        alt: "Relatives you already have: plants in the collection from the same genus and the same family",
        title: "Relatives you already have",
        caption:
          "The other plants in the collection from the same genus and the same family. It is a simple lookup against the plant family tree, not a model call, and it quietly teaches how a collection fits together.",
        width: 1166,
        height: 1469,
      },
      {
        src: "/images/conservatory/4-pot-tags.jpg",
        alt: "The pot tags page: choose plants by place, choose the first free label, and preview the printable sheet of QR labels",
        title: "Pot tags",
        caption:
          "Choose the plants, choose the first unused label on a partly used sheet, and print QR tags on standard address labels. Scanning one opens that plant's page, and the address never changes, so a tag printed today still works years from now.",
        width: 1600,
        height: 1250,
      },
    ],
    tags: ["Python", "Next.js", "SQLite", "Pl@ntNet", "Claude"],
    techStack: [
      "Python",
      "Pl@ntNet API",
      "GBIF API",
      "Wikipedia API",
      "Vercel AI Gateway",
      "Anthropic / Claude Sonnet",
      "SQLite",
      "Next.js 16 (App Router)",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "QR codes (server-rendered SVG)",
      "Caddy",
      "systemd / Ubuntu",
      "pytest / Vitest",
      "GitHub Actions",
    ],
    designDecisions: [
      {
        title: "Measure the identifier before designing the screen.",
        body: "The first thing built was a throwaway script that ran real photos from the family's own shelf through the plant identifier. Houseplants came back confident. Succulents usually came back with the right genus and an unsure species, because most of them are nursery hybrids that no field guide names. That shaped the whole design: the owner always confirms, a plant keeps the name on its nursery tag beside the scientific one, and care advice works at the genus level, which is how plant care works anyway.",
      },
      {
        title: "The camera roll is the offline mode.",
        body: "The far flower bed has no Wi-Fi, and nobody wanted to install an app. So photos are taken with the phone's ordinary camera and sent later from the house, one plant at a time. Each photo is shrunk in the browser and sent on its own with retries, so a dropped connection loses nothing, and every plant waits in a queue on the home server that survives a restart. A strip on the home page says how many plants are waiting for a name.",
      },
    ],
    // Terse, matching the other grids: each card names one call and its one constraint.
    aiIntegrations: [
      {
        name: "Plant identification",
        provider: "Pl@ntNet",
        description:
          "A classifier trained for exactly this job, preferred over a general AI model that would cost more per photo and know less. Calls go through a single queue that stays inside the free daily limit.",
      },
      {
        name: "Care sheets",
        provider: "Anthropic / Claude Sonnet",
        description:
          "Written once per species, not per visit, so a 150-plant collection costs pennies. A validator rejects any sheet that skips a section or runs outside its length limits before it reaches the page.",
      },
      {
        name: "Species enrichment",
        provider: "GBIF + Wikipedia",
        description:
          "The plant family tree and a plain-language summary, fetched once per species while the queue is idle and stored, so pages keep working when either service is down.",
      },
    ],
    liveUrlNote: "Runs privately on the family's home network; no public demo",
    repoUrl: "https://github.com/reclinerhead/conservatory",
    status: "live",
    order: 4,
  },
  {
    slug: "quarry",
    title: "The Quarry",
    tagline:
      "A rock and mineral collection that explains itself. Two AI models from different companies suggest what a stone is, a kitchen-table test settles the lookalikes, and the owner has the final word.",
    // The two-opinion design is the story here, so it gets the middle
    // paragraph; the measured numbers back it and must match the repo's Phase 0.
    description: [
      "The Quarry is a living catalog of the rocks, minerals, and fossils in one family, the stones that come home from beaches, creek beds, and gem shows and end up in egg cartons and windowsills. Photograph a stone with a coin beside it for scale, and the Quarry suggests what it is, adds it to the collection once a person confirms the name, and builds it a page: its hardness, its crystal shape, what it is made of, and where in Michigan and across the country it has been found.",
      "Plants and birds have purpose-built identification services. Rocks do not, so the Quarry uses general vision AI, and before building anything I measured how far to trust it. On photos of 38 expert-identified specimens, the first guess was right about three times in five, whichever of four models made it, and the most expensive did no better than the cheapest. What held up was agreement: when two models from different companies named the same mineral, they were right nearly nine times in ten. So the app speaks in words, not percentages. It says “probably galena” when the two agree and “could be pyrite or chalcopyrite” when they do not.",
      "When the candidates are lookalikes, the app suggests the one simple test that would tell them apart: scratch it on glass, streak it on the back of a tile, drop vinegar on it, hold a magnet to it. The answer goes back to the models as new evidence. The owner always confirms the final name and records how they know, from a dealer's label, from the tests, or from someone at the rock club, so over time the family builds its own answer key for judging the next model before switching to it.",
    ],
    thumbnail: quarryHero,
    heroImage: quarryHero,
    screenshots: [
      {
        src: "/images/quarry/1-confirm.jpg",
        alt: "The Quarry confirm screen: a fossil coral photographed beside a penny for scale, named Favosites, with the question “How do you know?” and its answers",
        title: "Naming a stone",
        caption:
          "A fossil coral photographed beside a penny, so the models can judge its size. Once it is named, the app asks how the owner knows, which is what lets the family score the models against real answers later.",
        width: 1600,
        height: 975,
      },
      {
        src: "/images/quarry/2-stone.jpg",
        alt: "A stone page for Quartz with Pyrite on matrix: the main photo, its tags, and more photos of the stone",
        title: "A page for every stone",
        caption:
          "Named the way a dealer's label at a rock show names it: the main mineral first, the others “with” it, and the rock it grew “on.” Below the photos sit its specimen label, its home tests, and how it was named.",
        width: 1600,
        height: 1119,
      },
      {
        src: "/images/quarry/3-properties.jpg",
        alt: "Mineral properties for Quartz: formula, Mohs hardness, crystal system, luster, streak, cleavage, and specific gravity",
        title: "What the mineral is",
        caption:
          "The mineral's reference card from the leading mineral database: formula, hardness, crystal system, luster, streak. Every term carries an info mark, because the person who built it could not tell quartz from calcite either.",
        width: 1093,
        height: 545,
      },
      {
        src: "/images/quarry/4-where-found.jpg",
        alt: "Where it's found: Quartz localities counted by Michigan county and by state across the USA",
        title: "Where it is found",
        caption:
          "How many places the mineral has been reported, county by county in Michigan and state by state across the country. Looked up once, saved, and refreshed monthly, so the page never waits on an outside service.",
        width: 1093,
        height: 891,
      },
      {
        src: "/images/quarry/5-periodic-table.jpg",
        alt: "Your periodic table: nine elements lit up from the stones in the collection, with copper and lead newly added",
        title: "Your periodic table",
        caption:
          "Every element in every named stone lights up on a periodic table, and tapping one lists the stones that carry it. Alongside it, the ten minerals of the hardness scale, talc to diamond, are a set to collect.",
        width: 1600,
        height: 1450,
      },
    ],
    tags: ["Vision AI", "Python", "Next.js", "SQLite", "Mindat"],
    techStack: [
      "Python",
      "Vercel AI Gateway",
      "Anthropic / Claude Haiku",
      "Google / Gemini Flash",
      "OpenMindat API",
      "Wikipedia API",
      "Pillow / HEIC decoding",
      "SQLite",
      "Next.js 16 (App Router)",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Caddy",
      "systemd / Ubuntu",
      "pytest / Vitest",
      "GitHub Actions",
    ],
    designDecisions: [
      {
        title: "Agreement is the signal, not the model's own confidence.",
        body: "A model's stated confidence turned out to be a weak guide: its most confident answers were nearly always right, but they came on only a third of the stones, and a low score often changed when the same photo was asked again. Two models from different companies agreeing was a far better signal, better even than two models from the same company agreeing. Both cost a fraction of a cent per photo, so a family's whole backlog costs a dollar or two to identify, and either model can be swapped with a one-line configuration change.",
      },
      {
        title: "A test is offered only when it would change the answer.",
        body: "A clear crystal could be quartz, calcite, or fluorite. Quartz scratches glass, calcite fizzes in vinegar, and fluorite does neither, so that is the test the screen offers. A test whose result every candidate would share is never shown, and each possible result is worded by candidate, so the owner can see which name it supports. It sits behind “want to be sure?” because the app names what it can without it.",
      },
    ],
    aiIntegrations: [
      {
        name: "Two-opinion identification",
        provider: "Anthropic / Claude Haiku + Google / Gemini Flash",
        description:
          "Both models read the same photos and notes and must answer in one fixed format: candidates, the features they saw, and the tests that would separate them. Agreement becomes “probably”; disagreement becomes “could be.”",
      },
      {
        name: "Mineral lookups",
        provider: "OpenMindat + Wikipedia",
        description:
          "Every name the models suggest is checked against the mineral database, which tells two names for the same stone apart from a real disagreement. Records are fetched once and saved, so pages keep working when either service is down.",
      },
      {
        name: "Home tests as evidence",
        provider: "In-house",
        description:
          "A recorded scratch test is compared against each candidate's known hardness, and a name that cannot fit carries a quiet note. “Not tried” is never treated as “no.”",
      },
    ],
    liveUrlNote: "Runs privately on the family's home network; no public demo",
    repoUrl: "https://github.com/reclinerhead/quarry",
    status: "live",
    order: 5,
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: Project | null;
  next: Project | null;
} {
  const sorted = [...projects].sort((a, b) => a.order - b.order);
  const idx = sorted.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? sorted[idx - 1] : null,
    next: idx < sorted.length - 1 ? sorted[idx + 1] : null,
  };
}
