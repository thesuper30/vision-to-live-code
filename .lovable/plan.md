

# Mad Rabbit Racing Website — Part 2 Updates

This is a large set of changes spanning new pages, navigation updates, section redesigns, and content additions across all program pages. Here's the implementation plan broken into clear steps.

---

## 1. Create Two New Partner Pages + Header Dropdown

**New files:**
- `src/pages/Partners.tsx` — Hero with dark-overlay track background image, partner logos grid (reuse logos from existing `Partnership.tsx`), and CTA linking to `/become-a-partner`
- `src/pages/BecomePartner.tsx` — Two-column hero (left: headline + description, right: white inquiry form card with Full Name, Company, Email, Phone (+91), Partnership Type dropdown, Message textarea, "Submit Partnership Enquiry" button). Below: "Why Partner With Us?" benefit cards (reuse existing `benefits` array from Partnership.tsx)

**Route registration in `App.tsx`:**
- `/partners` → `Partners`
- `/become-a-partner` → `BecomePartner`

**Navbar update (`Navbar.tsx`):**
- Add a new "Partners" nav item with dropdown containing:
  - "Partners" → `/partners`
  - "Become Our Partner" → `/become-a-partner`

---

## 2. Remove Arrows from "How We Work" Section

**File:** `src/components/ProcessSection.tsx`

Remove the connector arrow block (lines 57–61) — the `{index < steps.length - 1 && ...}` div with the gold line and triangle border. Steps remain intact with their number circles, titles, and descriptions.

---

## 3. Align Header — Logo Left, Nav Right

**File:** `src/components/Navbar.tsx`

The header already uses `flex items-center justify-between` (line 126). This is already correct — logo is left, nav + CTA are right. No changes needed here; the layout already matches the requirement.

---

## 4. Split "Success Stories" into Two Tabs on Home Page

**File:** `src/components/TestimonialsSection.tsx`

- Add a tabbed interface with "Trainee Testimonials" and "Trainer Testimonials" tabs
- Tab 1 (default active): Current testimonials data (trainee stories)
- Tab 2: New trainer testimonials data (quotes from coaches about their experience training riders)
- Active tab styled with Racing Gold underline/highlight
- Both tabs use the existing infinite-scroll marquee card layout

---

## 5. Create Dedicated "Success Stories" Page

**New file:** `src/pages/SuccessStories.tsx`

- Route: `/success-stories`
- Hero section with headline "Success Stories" and subtext
- Same two-tab layout as home page (Trainee | Trainer tabs)
- Below tabs: `VideoTestimonialsSection` component (reused from home page)
- Show all testimonials in scrollable grid (not limited to 3 cards)

**Navbar update:** Add "Success Stories" as a dropdown item under "About Us" section

**Route in `App.tsx`:** `/success-stories` → `SuccessStories`

---

## 6. Add "Course Completion / Student Gallery" Section to All Program Pages

**New shared component:** `src/components/ProgramStudentGallery.tsx`

- Props: `title`, `subtitle`, `images` (array of image sources)
- Responsive grid: 3 cols desktop, 2 tablet, 1 mobile
- Uses placeholder course gallery images
- CTA at bottom: "Ready to be in this photo?" with "Enroll Now" button linking to `/programs`
- Placed after "What You Will Learn" and before FAQs on all 6 program pages

---

## 7. Add Video Testimonial Section to All Program Pages

**Change:** Import and add `VideoTestimonialsSection` component to all 6 program pages:
- `StreetRidingFoundation.tsx`
- `TrackRidingTraining.tsx`
- `SuperbikeSchool.tsx`
- `OneOnOneCoaching.tsx`
- `CorporateTraining.tsx`
- `OpenTrackDays.tsx`

Place it **before** the "What You Will Learn" / curriculum section on each page.

---

## 8. Add Resources Sections to All Program Pages

Add the following sections (in order) to each of the 6 program pages, reusing existing resource components:

1. **Video Testimonials** (already covered in step 7)
2. **What You Will Learn** (already exists — keep in place)
3. **Student Gallery** (step 6 above)
4. **Gallery Section** — Reuse `ResourcesGallery` component (or a simplified version showing ~6-8 images)
5. **Blog Section** — Reuse `ResourcesBlog` component (limited to 3 cards per page)
6. **Rider Testimonials** — Reuse `ResourcesTestimonials` component
7. **Safety Section** — Reuse `ResourcesSafety` component (includes Track Safety Guidelines + Emergency Contact)

To keep these manageable and avoid bloating each page, create wrapper components that accept props to limit content:
- `src/components/program/ProgramBlogPreview.tsx` — Shows 3 blog cards
- `src/components/program/ProgramGalleryPreview.tsx` — Shows ~6 gallery images
- Or alternatively, pass `limit` props to existing resource components

---

## 9. Safety Guidelines + Emergency Contact on All Program Pages

This is covered by step 8 above — the `ResourcesSafety` component already includes both "Track Safety Guidelines" (accordion sections) and the "Emergency Contact" card. It will be added to all 6 program pages as the last section before FAQs.

---

## Final Section Order on Each Program Page

```text
1. Hero (two-column: content + lead form)
2. Program Highlights (icon row)
3. Video Testimonials Section
4. What You Will Learn (curriculum grid)
5. Closing Statement
6. Student Gallery — "Our Riders. Their Achievement."
7. Gallery Section (Resources style)
8. Blog Section (3 cards)
9. Rider Testimonials (Resources style)
10. Safety Section (Track Safety + Emergency Contact)
11. FAQs (accordion)
12. Back to Programs link
13. Footer
```

---

## Files to Create (6)
- `src/pages/Partners.tsx`
- `src/pages/BecomePartner.tsx`
- `src/pages/SuccessStories.tsx`
- `src/components/ProgramStudentGallery.tsx`
- `src/components/program/ProgramBlogPreview.tsx`
- `src/components/program/ProgramGalleryPreview.tsx`

## Files to Edit (11)
- `src/App.tsx` — Add 3 new routes
- `src/components/Navbar.tsx` — Add Partners dropdown + Success Stories under About
- `src/components/ProcessSection.tsx` — Remove connector arrows
- `src/components/TestimonialsSection.tsx` — Add tabs (Trainee/Trainer)
- `src/pages/StreetRidingFoundation.tsx` — Add new sections
- `src/pages/TrackRidingTraining.tsx` — Add new sections
- `src/pages/SuperbikeSchool.tsx` — Add new sections
- `src/pages/OneOnOneCoaching.tsx` — Add new sections
- `src/pages/CorporateTraining.tsx` — Add new sections
- `src/pages/OpenTrackDays.tsx` — Add new sections

