

# Plan: Add Sections to Become Partner & About Pages

## Overview
Three new sections: "Powerful Business Opportunities" strip + "Partnership Types" sticky-scroll cards on `/become-a-partner`, and "The Crew" section on `/about`.

---

## 1. Copy uploaded images into project

Copy the 4 tier images to `src/assets/`:
- `title_sponsor.png`, `powered_by_sponsored.png`, `silver_tier.png`, `bronze_tier.png`

## 2. Create `PartnershipOpportunities` component

**File:** `src/components/partner/PartnershipOpportunities.tsx`

A compact dark banner section with:
- Pre-heading "WHAT WE OFFER" + heading "Powerful Business Opportunities" + subheading "Align your brand with speed, passion, and performance."
- 8 icon-cards in a horizontal flex-wrap row (motorcycle, shirt, truck, image, smartphone, mic, tent, flag icons from lucide-react)
- Each card: icon above, short label below, dark card background (`bg-light-gray`), compact sizing

## 3. Create `PartnershipTiers` component

**File:** `src/components/partner/PartnershipTiers.tsx`

Reuses the **same sticky-scroll card pattern** from `StackingModules.tsx` (framer-motion `useScroll`/`useTransform`, sticky positioning) but customized for partnership tiers:
- 4 cards, each with LEFT content (tier name in bold white, price in `text-electric-cyan`, bullet list with racing-gold chevron icons, add-ons sub-list) and RIGHT image (~45% width) using the uploaded tier images
- Data array contains the 4 tiers with exact content from the prompt
- Dark gradient card backgrounds matching site theme

## 4. Update `BecomePartner.tsx`

Insert two new sections after the "Key Benefits" section (line 204) and before the Gallery section (line 207):

```
{/* After Key Benefits */}
<div id="business-opportunities" data-submenu-label="Opportunities">
  <PartnershipOpportunities />
</div>
<div id="partnership-types" data-submenu-label="Partnership Types">
  <PartnershipTiers />
</div>
{/* Gallery continues here */}
```

Import the two new components.

## 5. Create `TheCrewSection` component

**File:** `src/components/TheCrewSection.tsx`

- Section heading: "THE CREW" with pre-heading "BEHIND THE SCENES"
- Horizontal row of role badges: Team Principal, Team Manager, Race Engineer, Suspension Technician, Technician x2, Asst. Technician, Marketing & Social Media
- Each badge: dark card (`bg-light-gray` or `bg-card`) with white text, subtle border, flex-wrap on mobile
- A `Users` group icon on the right side of the heading area
- Matches the dark theme of surrounding About page sections

## 6. Update `About.tsx`

Insert `<TheCrewSection />` after the Founder section (`<FounderEditorial />` at line 194) and before the Milestones section (line 197). Add the import.

---

## Technical Details
- **PartnershipTiers** uses framer-motion's `useScroll` + `useTransform` with `sticky` positioning, identical to `StackingModules.tsx` pattern
- Tier images imported as ES6 modules from `src/assets/`
- All new sections include `id` and `data-submenu-label` attributes for `DynamicSubNav` integration
- Lucide icons used throughout (Bike, Shirt, Truck, Image, Smartphone, Mic, Tent, Flag, ChevronRight, Users)

