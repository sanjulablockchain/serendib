# Why Serendib comparison and family of care band

Date: 2026-12-03. Branch: `feat/why-serendib` (worktree `.worktrees/why-serendib`). Do not merge until the
owner confirms.

## Intent

Competitor research (LA pediatric practices, primary care brands and IPAs) showed rivals sell size,
night access or mission, but rarely show proof, and parents pick on plan first and place second.
Serendib already has the strongest pediatric story (any clinic, one chart, after hours care inside the
network, we do the switch), but on the landing page it is scattered: a six slide hero shows one point
at a time, four small cards, a ticker, a stats row and a tabbed "Not a typical IPA" block that shows
one of four tabs at a time. Most visitors never see all of it.

The owner wants every "why choose us" point visible at once on the landing page, as a side by side
"Serendib vs a typical IPA" comparison (mockup option B), plus a band showing the whole family of
sister brands. The owner also wants the contradictory numbers across the site fixed.

## Goals

1. A new always visible comparison section directly under the hero and ticker: eight rows, each with a
   label, a short note, a Serendib mark and a "typical IPA" answer.
2. A "One family of care" band on the home page linking the sister brands parents would use.
3. One consistent set of facts across the site: 25 clinics, 95 doctors, telehealth 7 days a week.
4. Remove claims we cannot prove today ("the only IPA ...", "24/7" telehealth).

## Non goals

- No change to the hero slideshow mechanics, the Stats, After Hours, Doctors, Compliance, Transfer,
  News or Switch sections beyond copy fixes listed below.
- No change to the Who We Are "Our group" section layout (copy fixes only).
- No review widget or Google rating yet (needs a sourced figure; later work).
- No changes to the other sites (ktdoctor.com, sgmdoctor.com, etc.).

## Anti goals

- Naming or implying specific competitors. "Typical IPA" answers stay general and fair.
- Any point repeated in two places on the home page.
- Horizontal scroll at 375px, or a table that only works on desktop.
- External images (all logos must be downloaded into `public/images`).

## Decisions made with the owner

- Layout: option B, comparison checklist (owner picked over a promise grid and a journey layout).
- Placement: option 1, "move it up and merge". New home order:
  Hero, Marquee, **WhyCompare (new)**, Stats, AfterHours, Doctors, Partners, **FamilyOfCare (new)**,
  Compliance, TransferTeaser, News, MakeTheSwitch.
  `KeyPoints` (4 cards) and `PlanOptions` (tabbed) are removed from the home page and deleted along
  with their content and types, since nothing else uses them.
- Add the family band. The two partner logos (Kids & Teens, Afterhours) move out of `Partners` into the
  band; the health plans list stays in `Partners`.
- Facts (proposed by Claude, owner did not object): 25 clinics and 95 doctors everywhere, matching
  ktdoctor.com; "telehealth 7 days a week"; "The only IPA with pediatric urgent care" becomes
  "Pediatric urgent care in our own network" (or similar wording without "only").

## Approaches considered

| Approach | Trade off | Outcome |
|---|---|---|
| 1. Move up and merge: new table under the hero replaces the 4 cards and the tabs | Most visible, no repetition, deletes two sections | **Picked** |
| 2. Swap in place: table replaces only the tabs, cards stay | Smallest change, but points repeat and the table sits lower | Rejected |
| 3. Add table, keep everything | Page says the same thing three times | Dropped |

## Design

### WhyCompare section (`src/components/sections/WhyCompare.tsx`, Server Component)

Heading keeps the existing voice: eyebrow "WHY SERENDIB HEALTHWAYS", title "Not a typical IPA.", the
existing description paragraph (about being backed by one pediatric medical group). Then the
comparison with column headers "WHAT YOUR CHILD GETS", "SERENDIB", "TYPICAL IPA".

Rows (label, note, typical IPA answer); wording final in implementation, no dash punctuation:

1. See any doctor at any of our 25 clinics. Note: records sync to every clinic. Typical: one office.
2. One chart across every clinic. Note: your child's history goes where they go. Typical: separate
   records.
3. Same day sick and well visits, 7 days a week. Typical: varies.
4. Pediatric urgent care after hours, in our own network. Note: fewer patients than an ER. Typical:
   the ER.
5. Every major plan, Medi-Cal included. Note: Medi-Cal, L.A. Care, Health Net, Molina, Blue Shield,
   Anthem Blue Cross. Typical: varies.
6. Your doctors stay when your plan changes. Typical: start over.
7. Referrals reviewed by our own Pediatric Medical Directors, with standing and extended referrals.
   Typical: insurance first.
8. We do the switch paperwork, with an immediate transfer. Note: phone, text or Messenger in English
   and Spanish. Typical: you do it.

Markup: a real `<table>` with `<caption>` (visually hidden) and `scope` headers for desktop
(`nav:` and up). Below `nav`, the same data renders as a stacked list of cards per row: label, note,
then "Serendib ✓" and "Typical IPA: one office" side by side. Serendib mark is gold with a visually
hidden "Yes" for screen readers. Reuse existing tokens and the gold line and row gradient look from
`HudRow` / `KeyPoints` (`border-line`, `from-row-from to-row-to`, `text-gold-bright`, `font-display`).
No new tokens expected; if one is needed, add dark and light values in `globals.css`.

Content: `whyCompare` (heading, column labels) and `whyCompareRows: CompareRow[]` in
`src/content/home.ts`; `CompareRow = { label: string; note?: string; typical: string }` in
`src/types`.

### FamilyOfCare band (`src/components/sections/FamilyOfCare.tsx`, Server Component)

Eyebrow "ONE FAMILY OF CARE", title "Everything your child needs, under one group." A responsive grid
of brand tiles (1 column at 375px, 2 at `sm`, 4 at `wide`). Each tile: logo on the existing
cream plate style, brand name, one line, link out with `linkProps` (external links get
`target="_blank" rel="noopener noreferrer"`). Brands, in order:

| Brand | Line | Link | Logo |
|---|---|---|---|
| Kids & Teens Medical Group | 25 pediatric clinics across California | https://www.ktdoctor.com/ | existing `partners/kids-and-teens.webp` |
| Afterhours Pediatric Urgent Care | Pediatric urgent care, nights and weekends | https://pediatricafterhour.com/ | existing `partners/afterhours-pediatric.webp` |
| St. Gianna Medical Group | Family care for parents too | https://sgmdoctor.com/ | download from sgmdoctor.com, optimize |
| LAIPT | Physical, occupational and speech therapy | none until it has its real domain | download from laipt.vercel.app, optimize |

Content: `familyOfCare` heading plus `familyBrands: FamilyBrand[]` in `src/content/home.ts`.
`Partners.tsx` drops its logo row and `partnerLogos` moves into `familyBrands`.

### Copy and fact fixes

- `src/content/home.ts`: hero slide II "telehealth 24/7" to "telehealth 7 days a week"; hero slide V
  title drops "The only IPA with" (for example "Pediatric urgent care, in our own network.");
  `afterHours.eyebrow` "THE ONLY IPA OF ITS KIND" to a non exclusive eyebrow; `stats` stays 25 / 95.
- `src/content/who-we-are.ts`: lines 53 to 58 (11 locations, 15+ offices, 30+ doctors) to 25 clinics
  and 95 doctors; "The only IPA offering pediatric after-hours care." reworded without "only".
- `src/content/our-partners.ts`: remove "the only IPA" claims (lines 39, 54).
- `src/content/our-doctors.ts`: "61 providers ... across 24 clinics" to 95 doctors across 25 clinics.
- `src/content/blog.ts` line 168: to 25 clinics; check `blog.test.ts` still passes.
- Prefer a shared `network` constant (`clinics: 25`, `doctors: 95`) in `src/content/site.ts` used by
  every file above, so the numbers cannot drift again.

## Constraints (from CLAUDE.md)

Mobile first, check 375 / 768 / 1280, tap targets 44px, no horizontal scroll; no dash punctuation in
visible text (`npm run check:dashes`); theme tokens only; Tailwind only, `cn()`; light and dark mode
both readable (WCAG AA); `next/image` with `sizes`, lazy loading, images under 300 KB, new filenames;
no external images; copy in `src/content`; small Conventional Commits; `npm run check` and
`npm run build` pass; do not merge until the owner confirms.

## Owner answers (2026-12-03, approved "go with your suggestions")

1. Numbers: "25 clinics and 95 doctors" for the whole Kids & Teens network; keep "11 locations in Los
   Angeles County" where copy is about LA only (the "15+ across California" figure becomes 25 clinics);
   Our Doctors says the 61 listed doctors are part of the network of 95 ("61 of our doctors are listed
   here"). The shared `network` constant holds `clinics: 25`, `doctors: 95`, `laLocations: 11`,
   `listedDoctors` derived from the finder data where practical.
2. Logos: download the St. Gianna and LAIPT logos from their live sites, optimize, store under
   `public/images/partners/`.
3. LAIPT: shown without a link until it has its real domain (Claude's call; a vercel.app preview URL
   is not linked from a production site). Tiles support an optional link.
4. Kids and Teens Foundation: left out until it launches. The band has four brands: Kids & Teens,
   Afterhours, St. Gianna, LAIPT. Grid: 1 column, 2 at `sm`, 4 at `wide`.
5. When finished, run the dev server so the owner can review. Do not merge until the owner confirms.

## Calls made by Claude after the builder check

- Visual reference: `design/` is empty, so both new sections are styled from existing sections
  (`HudRow`, `KeyPoints`, `OurGroup` plates). The approved mockup (option B and the family band) lives in
  the brainstorm session, not the repo. The owner reviews the result on the branch before merge.
- "Typical IPA" column: muted text (`text-subtle`), no red or amber, so it reads as fair, not alarmist.
- "No repetition" means no two sections doing the same job. The hero slideshow stays as a teaser and
  is not trimmed; the Marquee and Stats stay. Row 5's note is shortened to "Medi-Cal included" plus a
  link to the plan list in Partners (`#plans`) instead of repeating every plan name.
- FamilyOfCare sits directly after Partners; the Partners paragraph about Kids & Teens stays.

## Left to the builder

Exact copy within the rows above, spacing and type scale (match existing sections), whether the
mobile card view uses `HudRow`, and commit breakdown.

## Addendum: family slide in the hero (owner picked option A, 2026-12-03)

The hero slideshow gains a seventh slide, "One family of care.", with a row of the four family brand
logos (from `familyBrands`) under the description and a "MEET THE FAMILY" button to `#family`. It reuses
the existing front desk family photo. Rejected: one slide per brand (ten slides, and no photos for the
brands). `HeroSlide` gains an optional `logos?: FamilyBrand[]`. On phones the logo plates shrink so all
four stay on one row.
