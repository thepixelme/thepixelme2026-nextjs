# Data

Static portfolio content is split across two locations:

- **[src/lib/portfolio-data.ts](../src/lib/portfolio-data.ts)** — `ABOUT`, `SOCIALS` and their interfaces.
- **[src/lib/projects/](../src/lib/projects/)** — one file per project (`apipeek.ts`, etc.), the `Project` / `Highlight` / `Learning` / `ProjectTag` types and the canonical `PROJECT_TAGS` array in [types.ts](../src/lib/projects/types.ts), and an [index.ts](../src/lib/projects/index.ts) that aggregates the per-project exports into `PROJECTS: Project[]`.

Apps import directly from these — there is no API layer, no CMS, no fetch.

## Types

### `Project` ([src/lib/projects/types.ts](../src/lib/projects/types.ts))

```ts
interface Highlight {
  title: string;
  body: string;       // supports \n\n for paragraphs and inline `code` / **bold** / *em*
  code?: string;      // optional code snippet rendered as a mono block
}

interface Learning {
  lead: string;       // bolded headline of the takeaway
  body: string;       // explanation; same inline-formatting support as Highlight.body
}

interface Screenshot {
  src: string;        // path under /public, e.g. "/apipeek/screenshot-1.jpg"
  alt: string;        // descriptive alt text; also used as the lightbox aria-label
}

type ProjectTag =
  | "App"
  | "Web"
  | "TypeScript"
  | "Swift"
  | "Node.js"
  | "React"
  | "React Native"
  | "Next.js"
  | "PostgreSQL"
  | "WordPress"
  | "Shopify"
  | "Supabase"
  | "Stripe";

interface Project {
  id: string;
  title: string;
  tags: ProjectTag[];
  summary: string;        // one-liner; shown on grid card and as the tagline in detail
  description: string;    // 1–2 sentences; lede paragraph in detail view
  link?: string;          // primary CTA href (live demo / install / canonical URL)
  linkLabel?: string;     // primary CTA label; defaults to "Visit project"
  source?: string;        // optional source-code URL; renders a "View source" button next to the primary CTA
  logo?: Screenshot;      // optional brand icon; rendered as the Finder card thumbnail (preferred over screenshots[0]) and as a 64px chip to the left of the title in ProjectDetail
  screenshots?: Screenshot[]; // index 0 becomes the hero; full set rendered as a gallery section in ProjectDetail with click-to-lightbox

  // Optional case-study fields. Render only when present; light projects
  // can omit them and fall back to the title + description layout.
  role?: string;          // e.g. "Sole engineer and designer"
  stack?: string[];       // tech list rendered as mono pills in the meta strip
  status?: string;        // e.g. "v0.0.1, prepared for Chrome Web Store submission"
  orientation?: "landscape" | "portrait"; // default "landscape"; "portrait" switches FinderApp card to object-contain and PreviewApp/CaseStudy slots to aspect-9/19 with a 3-col gallery
  problem?: string;       // long prose; supports \n\n + inline formatting
  highlights?: Highlight[];
  designNotes?: string;   // long prose
  learnings?: Learning[]; // bullet list with bold leads
}
```

Used by: [FinderApp](../src/components/apps/FinderApp.tsx) (grid card uses `id`, `title`, `summary`, `tags`, and `screenshots[0]` as the thumbnail when present, otherwise a gradient-with-initial fallback) and [ProjectDetail](../src/components/apps/ProjectDetail.tsx) (case-study layout — renders any optional fields that are present, including `screenshots` as the hero image plus a gallery section with a shared lightbox). [TerminalApp](../src/components/apps/TerminalApp.tsx) reads `id` and `title` for `ls projects`.

### `Social`

```ts
interface Social {
  label: string;
  href: string;
  brand: "github";
}
```

Used by: [AboutApp](../src/components/apps/AboutApp.tsx) and the `BRANDS` map there. The `brand` literal union must match the keys of `BRANDS`. Adding a brand requires three coordinated edits:

1. Add the literal to `Social["brand"]`.
2. Add a matching `simple-icons` import + entry in `BRANDS` in [AboutApp.tsx](../src/components/apps/AboutApp.tsx).
3. Add the entry to `SOCIALS`.

## `ABOUT`

A plain object (not an interface'd type) with the operator's identity:

| Field      | Type       | Current value                                                                                  |
| ---------- | ---------- | ---------------------------------------------------------------------------------------------- |
| `name`     | `string`   | `"Nhat Nguyen"`                                                                                |
| `handle`   | `string`   | `"thepixelme"`                                                                                 |
| `title`    | `string`   | `"The Bridge Between Technology and Business"` (also the browser tab title, via `metadata` in [layout.tsx](../src/app/layout.tsx)) |
| `location` | `string`   | `"USA, Earth"`                                                                                 |
| `bio`      | `string`   | `"I'm the bridge between technology and business. I lead technology teams that build and launch products to solve business problems. I'm Director of Product at Bonneville International, a media company, and I co-founded LamGig, a platform that gives small businesses their own website, apps, online ordering, booking, and marketing. I've been a software engineer for more than a decade, and I designed and built LamGig myself. The work I like best is where the technical decision and the business decision are the same decision: what to build, what to buy, and what it will cost to run once real customers are on it."` |
| `skills`   | `{ category: string; items: string[] }[]` | 3 groups, 12 entries total, in this order: **Product & Leadership** (Product Strategy & Roadmapping, Agile Leadership, User-Centric Design), **Core Tech** (JavaScript, TypeScript, React, React Native, Node.js, PostgreSQL), **Cloud & Scaling** (AWS/DevOps, CI/CD Pipeline, System Architecture) |

The destination address for the contact form is *not* in this object — it lives in the server-only `CONTACT_EMAIL` env var (see [.env.example](../.env.example)) so forks set their own and the value never reaches the client bundle.

Read by: [AboutApp](../src/components/apps/AboutApp.tsx) (name, title, location, bio, skills), [ContactApp](../src/components/apps/ContactApp.tsx) (name), [TerminalApp](../src/components/apps/TerminalApp.tsx) (handle, title, bio), the [desk intro](../src/components/intro/DeskIntro.tsx) and the phone/tablet [HomeScreen](../src/components/mobile/HomeScreen.tsx) (name, title as the `<h1>`), and [layout.tsx](../src/app/layout.tsx) (name and title for the page `<title>`; the meta description is a separate string there).

## `SOCIALS: Social[]`

| `brand`  | `label`  | `href`                          |
| -------- | -------- | ------------------------------- |
| `github` | `GitHub` | `https://github.com/thepixelme` |

Order matters — it determines the rendered order in About → Find me.

## `PROJECTS: Project[]` ([src/lib/projects/index.ts](../src/lib/projects/index.ts))

| `id`                | file                                                             | `title`                                          | `tags`                                                                                      | rich case-study?              |
| ------------------- | ---------------------------------------------------------------- | ------------------------------------------------ | ------------------------------------------------------------------------------------------- | ----------------------------- |
| `lamgig-platform`   | [lamgig-platform.ts](../src/lib/projects/lamgig-platform.ts)     | LamGig: the growth platform for small businesses | Web · App · Next.js · PostgreSQL · React · TypeScript · Swift · Node.js · Supabase · Stripe | yes (full + 10 shots)          |
| `bonneville-mobile` | [bonneville-mobile.ts](../src/lib/projects/bonneville-mobile.ts) | Bonneville News & Sports Mobile                  | React Native · TypeScript · App                                                             | yes (full + 18 portrait shots) |
| `claudeswitcher`    | [claudeswitcher.ts](../src/lib/projects/claudeswitcher.ts)       | ClaudeSwitcher                                   | Swift · App                                                                                 | yes (full + logo + 2 shots)   |
| `heygrillhey`       | [heygrillhey.ts](../src/lib/projects/heygrillhey.ts)             | Hey Grill Hey: recipe and commerce rebuild       | Web · WordPress · Shopify · TypeScript · React                                              | yes (full + 6 shots)          |
| `apipeek`           | [apipeek.ts](../src/lib/projects/apipeek.ts)                     | APIPeek: JSON viewer and API sandbox             | React · TypeScript · App · Web                                                              | yes (full + 4 shots)          |

Each project lives in its own file under [src/lib/projects/](../src/lib/projects/) so that long-form copy doesn't crowd one giant module. [index.ts](../src/lib/projects/index.ts) imports each project file and exports `PROJECTS: Project[]` in the order they should appear in the Finder grid.

To add a new project: create `src/lib/projects/<id>.ts` with `export const <id>: Project = { ... }`, then add the import and array entry in `index.ts`. Tags must come from the canonical `ProjectTag` union — TypeScript will reject any stray string.

### Canonical tags

`PROJECT_TAGS` in [types.ts](../src/lib/projects/types.ts) is the single source of truth for the thirteen allowed tags and their display order in the Finder sidebar. Order is curated, not alphabetical — it walks from form factor to language to runtime to framework to database to platform:

| Tag            | Kind        |
| -------------- | ----------- |
| `App`          | form factor |
| `Web`          | form factor |
| `TypeScript`   | language    |
| `Swift`        | language    |
| `Node.js`      | runtime     |
| `React`        | framework   |
| `React Native` | framework   |
| `Next.js`      | framework   |
| `PostgreSQL`   | database    |
| `WordPress`    | platform    |
| `Shopify`      | platform    |
| `Supabase`     | platform    |
| `Stripe`       | platform    |

`ProjectTag` is derived as `(typeof PROJECT_TAGS)[number]`, so adding a new tag is a deliberate edit (update `PROJECT_TAGS` and the docs), not an emergent side effect of adding a project. [FinderApp](../src/components/apps/FinderApp.tsx) renders the sidebar `Tags` section directly from `PROJECT_TAGS`.

## Notes for editing

- No async/server side; changes appear at the next dev-server hot reload.
- Consumers import via named exports — `ABOUT`, `SOCIALS` from `@/lib/portfolio-data`; `PROJECTS` and the project types from `@/lib/projects`. Renaming a constant requires updating every consumer; TypeScript will surface them.
- There are no environment-specific overrides (no dev/prod data switch).
