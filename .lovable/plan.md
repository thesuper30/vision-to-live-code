

# Mad Rabbit Racing — MotoGP-Inspired Redesign Plan

This is a large-scale update touching nearly every page. The work is organized into reusable shared components and page-level integrations.

---

## New Shared Components to Create

### A. `MotoGPHero` — Reusable full-bleed hero (Changes #1, #8, #9)
- Full-width, 100vh, sharp background image (no blur/overlay except a bottom-heavy dark gradient for text readability)
- All text content (badge, heading, subtitle, CTA) positioned bottom-left
- Optional quick-access pill tabs below headline (Home page only: "Programs", "Events", "Riders", "Watch")
- Optional animated "NOW ENROLLING" badge in top-right corner (Home page only)
- Props: `backgroundImage`, `badge?`, `headline`, `subtitle`, `ctaButtons?`, `showTabs?`, `showEnrollingBadge?`
- Used on: Home, Racing Team, Programs, Resources, Partners, Events, and all individual program pages

### B. `MadRabbitRiders` — Riders & Trainers tabbed section (Change #3)
- Two tabs: "RIDERS" and "TRAINERS" with animated underline on active tab
- 3-col desktop / 2-col tablet / 1-col mobile card grid
- Cards: placeholder image + name + brief info
- Used on: All 6 individual program pages, placed right after hero

### C. `WhatToWatch` — Horizontal scrollable video cards (Change #4)
- Heading: "WHAT TO WATCH" with brand accent underline
- Horizontally scrollable row of thumbnail cards (image, title, description, duration badge)
- First card: "Mad Rabbit Expert Trainer Diaries"
- Remaining: placeholder content ("Race Day Breakdown", "Cornering Masterclass", etc.)
- Used on: ALL pages

### D. `HallOfFame` — Cinematic rider cards (Change #5)
- Heading: "HALL OF FAME" with subtitle "Our Best Riders"
- Full background image per card, rider name overlaid in bold white, achievement below
- Dark, dramatic, premium styling
- Used on: Home and About pages only

### E. `Documentaries` — Wide cinematic cards (Change #6)
- Heading: "DOCUMENTARIES" in bold uppercase
- Large wide cards with cinematic still, title overlay, play button icon
- First card: "Mad Rabbit Expert Trainer Diaries"
- Remaining: "Trainer Story: Road to Excellence", "Behind the Helmet", etc.
- Used on: ALL pages

### F. `FooterPartnerMarquee` — Infinite logo carousel for footer (Change #7)
- Infinite auto-scrolling horizontal strip of 10 partner logos (duplicated for seamless loop)
- Grayscale by default, full color on hover
- Placed inside Footer, above the copyright bar
- Reuses logo imports from `LogoMarquee.tsx`

---

## Page-Level Changes

### Home Page (`Index.tsx`)
- Replace `HeroSection` with `MotoGPHero` (full-bleed, bottom-left text, pill tabs, enrolling badge)
- Add `HallOfFame` section (after testimonials or before CTA)
- Add `WhatToWatch` section
- Add `Documentaries` section

### About Page (`About.tsx`)
- Replace current hero with `MotoGPHero`
- Add `HallOfFame` section
- Add `WhatToWatch` and `Documentaries` sections

### Racing Team (`RacingTeam.tsx`)
- Replace `RacingTeamHero` with `MotoGPHero` (already bottom-left, just ensure no blur, 100vh)
- Add `WhatToWatch` and `Documentaries` sections

### Programs Main Page (`Programs.tsx`) — Changes #11, #12
- Replace hero with `MotoGPHero`
- Change program card grid to 3 columns × 2 rows on desktop
- Trim card content: start from "We Cover..." list + closing line only; remove extra metadata/CTAs
- Add new `ExpertTrainers` section using existing coach data from `CoachesSection`
- Add `WhatToWatch` and `Documentaries` sections

### Individual Program Pages (6 pages) — Changes #9, #10, #3
- Replace `ProgramHero` with `MotoGPHero` (full-bleed, bottom-left text, no checkmark bullets)
- After hero: new section with program card (left) + lead form (right), side-by-side on desktop
- Add `MadRabbitRiders` section below that
- Add `WhatToWatch` and `Documentaries` sections

### Resources, Partners, Events Pages
- Replace respective hero sections with `MotoGPHero`
- Add `WhatToWatch` and `Documentaries` sections

### Footer (`Footer.tsx`)
- Add `FooterPartnerMarquee` above the copyright/bottom bar

### Popup (`FloatingPopup.tsx`) — Change #2
- Change badge text from "Next Event" to "TICKETS NOW AVAILABLE"

---

## Technical Details

**Files to create (7):**
- `src/components/MotoGPHero.tsx`
- `src/components/MadRabbitRiders.tsx`
- `src/components/WhatToWatch.tsx`
- `src/components/HallOfFame.tsx`
- `src/components/Documentaries.tsx`
- `src/components/FooterPartnerMarquee.tsx`
- `src/components/ExpertTrainers.tsx`

**Files to modify (~15):**
- `src/pages/Index.tsx` — swap hero, add new sections
- `src/pages/About.tsx` — swap hero, add HallOfFame + new sections
- `src/pages/Programs.tsx` — swap hero, 3-col grid, trim cards, add ExpertTrainers + new sections
- `src/pages/RacingTeam.tsx` — swap hero, add new sections
- `src/pages/Resources.tsx` — swap hero, add new sections
- `src/pages/Partners.tsx` — swap hero, add new sections
- `src/pages/Events.tsx` — swap hero, add new sections
- `src/pages/StreetRidingFoundation.tsx` — swap hero, add card+form section, MadRabbitRiders
- `src/pages/TrackRidingTraining.tsx` — same as above
- `src/pages/SuperbikeSchool.tsx` — same
- `src/pages/OneOnOneCoaching.tsx` — same
- `src/pages/CorporateTraining.tsx` — same
- `src/pages/OpenTrackDays.tsx` — same
- `src/components/Footer.tsx` — add FooterPartnerMarquee
- `src/components/FloatingPopup.tsx` — update badge text

**Styling approach:** All new components use existing Tailwind classes, brand colors (racing-black, racing-gold, electric-cyan, steel-gray), and framer-motion for animations. Placeholder images use gray backgrounds with centered label text.

