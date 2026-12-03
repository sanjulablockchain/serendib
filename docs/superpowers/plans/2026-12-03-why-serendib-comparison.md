# Why Serendib comparison and family band Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Show every "why choose Serendib" point at once as a Serendib vs typical IPA comparison under the hero, add a four brand "One family of care" band, and make clinic and doctor numbers consistent across the site.

**Architecture:** Two new Server Component sections fed by typed constants in `src/content/home.ts`; a shared `network` constant in `src/content/site.ts` feeds every number. `KeyPoints` and `PlanOptions` are deleted. Content invariants are pinned by a vitest content test.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind v4, vitest.

**Spec:** `docs/superpowers/specs/2026-12-03-why-serendib-comparison-design.md`

## Global Constraints

- No em dash, en dash or " - " in any visible text; `npm run check:dashes` passes.
- Theme tokens only, Tailwind only, `cn()` for merging, no inline color styles.
- Mobile first; no horizontal scroll at 375px; tap targets at least 44px; checked at 375, 768, 1280 in light and dark.
- `next/image` with `width`/`height` and `sizes`; no `priority` on these sections; raster under 300 KB; all images local in `public/images`.
- External links via `linkProps(href)` (`target="_blank" rel="noopener noreferrer"`).
- Copy lives in `src/content`; Server Components only (no `"use client"` in the new sections).
- Numbers: 25 clinics, 95 doctors, 11 LA County locations, telehealth "7 days a week"; no "only IPA" claims anywhere.
- Do not merge `feat/why-serendib` until the owner confirms.

## Review Focus

- A phone at 375px: the comparison must not render as a squeezed table; each row stacks as a card with both answers readable. Checked in the browser in Task 2.
- A screen reader user: the desktop table has a caption and `scope` headers, and the gold check mark has text ("Yes") rather than only a glyph. Pinned by markup in Task 2.
- A parent in light mode: gold marks and muted "typical" text keep AA contrast on the cream page. Checked in the browser in Task 2 and Task 3.
- A brand without a link (LAIPT): its tile renders as a plain tile, not a dead link. Pinned by the content test in Task 1 (`href` optional) and the component branch in Task 3.
- A future copy edit reintroducing a stale number ("30+", "61 providers across 24", "24/7" telehealth, "only IPA"). Pinned by the content test in Task 1.

---

### Task 1: Shared numbers, content and copy fixes

**Files:**
- Modify: `src/content/site.ts` (add `network`)
- Modify: `src/types/index.ts` (add `CompareRow`, `FamilyBrand`; remove `KeyPoint`, `PlanRow`, `PlanCategory`)
- Modify: `src/content/home.ts`, `src/content/who-we-are.ts`, `src/content/our-partners.ts`, `src/content/our-doctors.ts`, `src/content/blog.ts`
- Create: `src/content/home.test.ts`

**Interfaces:**
- Produces: `network = { clinics: 25, doctors: 95, laLocations: 11 } as const` in `site.ts`.
- Produces: `type CompareRow = { label: string; note?: string; noteLink?: { label: string; href: string }; typical: string }`.
- Produces: `type FamilyBrand = { name: string; line: string; href?: string; logo: string; logoWidth: number; logoHeight: number }`.
- Produces in `home.ts`: `whyCompare = { eyebrow, title, description, caption, columns: { feature, serendib, typical }, yes }`, `whyCompareRows: CompareRow[]` (8 rows, wording per spec), `familyOfCare = { eyebrow, title }`, `familyBrands: FamilyBrand[]` (Kids & Teens, Afterhours, St. Gianna, LAIPT without `href`). Removes `keyPoints`, `plan`, `planCategories`, `partnerLogos`.

- [ ] **Step 1: Write the failing test** `src/content/home.test.ts`:
  - `whyCompareRows` has length 8 and every row has a non empty `label` and `typical`.
  - `familyBrands.map(b => b.name)` equals `["Kids & Teens Medical Group", "Afterhours Pediatric Urgent Care", "St. Gianna Medical Group", "LAIPT"]`; LAIPT has no `href`; every `href` starts with `https://`; every `logo` starts with `/images/`.
  - Stale claims: the JSON of every exported constant in `home`, `who-we-are`, `our-partners`, `our-doctors`, `site` does not match `/only IPA/i`, `/telehealth 24\/7/i`, `/30\+/`, `/24 clinics/`, `/15\+/`.
  - No dash punctuation in the new constants (reuse the `hasDashPunctuation` approach from `blog.test.ts`).
- [ ] **Step 2: Run** `npx vitest run src/content/home.test.ts`. Expected: FAIL (missing exports and stale claims).
- [ ] **Step 3: Implement** the constants and copy fixes per spec "Copy and fact fixes" and "Owner answers"; numbers come from `network` via template strings. Our Doctors intro says the listed doctors are part of the network of `network.doctors` across `network.clinics` clinics.
- [ ] **Step 4: Run** `npx vitest run`. Expected: all PASS (including `blog.test.ts`).
- [ ] **Step 5: Commit** `fix: align clinic and doctor numbers and drop unproven claims` (content and test only; Task 2 and 3 components may still import removed names, so this commit includes the minimal `page.tsx` and component removals needed for `npm run typecheck` to pass, see Task 2 Step 1).

### Task 2: WhyCompare section replaces KeyPoints and PlanOptions

**Files:**
- Create: `src/components/sections/WhyCompare.tsx`
- Delete: `src/components/sections/KeyPoints.tsx`, `src/components/sections/PlanOptions.tsx`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes: `whyCompare`, `whyCompareRows` (Task 1).
- Produces: `export function WhyCompare(): JSX.Element`, section `id="plan"` (keeps the old anchor).

- [ ] **Step 1:** Delete the two old sections; set home order to Hero, Marquee, WhyCompare, Stats (in Container), AfterHours, Doctors, Partners, FamilyOfCare, Compliance, TransferTeaser, News, MakeTheSwitch. `WhyCompare` sits inside `Container` above `Stats`.
- [ ] **Step 2: Implement `WhyCompare`:** `SectionHeading` plus description; below `nav` a `<ul>` of stacked row cards (label in `font-display text-heading`, note in `text-subtle`, then two labelled answers: SERENDIB with a gold check and visually hidden `whyCompare.yes`, TYPICAL IPA with `typical` in `text-subtle`); at `nav` and up a `<table>` with `sr-only` `<caption>`, `<th scope="col">` headers and `<th scope="row">` labels, rows styled with `border-line-mid` and the `from-row-from to-row-to` gradient. Mobile list is `nav:hidden`, table is `hidden nav:table`.
- [ ] **Step 3: Run** `npm run typecheck && npm run lint && npm test`. Expected: PASS.
- [ ] **Step 4: Commit** `feat: show every reason to choose Serendib in one comparison`.

### Task 3: Family of care band and logos

**Files:**
- Create: `public/images/partners/st-gianna.webp` (or `.svg`), `public/images/partners/laipt.webp` (or `.svg`), downloaded from sgmdoctor.com and laipt.vercel.app, optimized under limits
- Create: `src/components/sections/FamilyOfCare.tsx`
- Modify: `src/components/sections/Partners.tsx` (remove the logo row), `src/app/page.tsx`

**Interfaces:**
- Consumes: `familyOfCare`, `familyBrands` (Task 1).
- Produces: `export function FamilyOfCare(): JSX.Element`, section `id="family"`.

- [ ] **Step 1:** Download and optimize the two logos; confirm `npm run check:images` passes.
- [ ] **Step 2: Implement `FamilyOfCare`:** `SectionHeading`, then a `<ul>` grid `grid-cols-1 sm:grid-cols-2 wide:grid-cols-4`; each tile has the cream logo plate (same classes as `OurGroup`), name, line; tiles with `href` render as `Link` with `linkProps(href)` and a min height of 44px; tiles without render as a plain `div`.
- [ ] **Step 3: Run** `npm run check && npm run build`. Expected: PASS.
- [ ] **Step 4: Visual check** in the dev server at 375, 768 and 1280, light and dark: no horizontal scroll, readable contrast.
- [ ] **Step 5: Commit** `feat: add the one family of care band`.
